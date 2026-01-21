/**
 * Meme Sniper Bot - Backend Server
 * 后端服务器 - Express + WebSocket
 *
 * Entry point for the backend application
 * 后端应用的入口点
 */

import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';
import dotenv from 'dotenv';

// Import services / 导入服务
import { getHeliusWebSocket } from './services/helius.js';
import { getRugCheckService } from './services/rugcheck.js';

// Import routes / 导入路由
import tradeRoutes from './routes/trade.js';

// Import bot / 导入机器人
import { startBot, getNotifier, getBot } from '../bot/index.js';

// Load environment variables / 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Store discovered pools / 存储发现的池
const poolManager = {
  pools: new Map(),
  addPool(pool) {
    this.pools.set(pool.address, pool);
    // Keep only last 100 pools / 只保留最近 100 个池
    if (this.pools.size > 100) {
      const oldest = this.pools.keys().next().value;
      this.pools.delete(oldest);
    }
  },
  getPool(address) {
    return this.pools.get(address);
  },
  getAllPools() {
    return Array.from(this.pools.values()).sort((a, b) => b.createdAt - a.createdAt);
  },
  getTopPools(limit = 10) {
    return this.getAllPools()
      .filter(p => p.rugScore >= 70)
      .slice(0, limit);
  },
};

// Middleware / 中间件
app.use(cors());
app.use(express.json());

// ===== API Routes =====
// ===== API 路由 =====

/**
 * Health check endpoint / 健康检查端点
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Meme Sniper Bot is running / Meme Sniper Bot 正在运行',
    timestamp: new Date().toISOString(),
    pools: poolManager.pools.size,
  });
});

/**
 * Get all discovered pools / 获取所有发现的池
 */
app.get('/api/pools', (req, res) => {
  const { limit, minScore } = req.query;

  let pools = poolManager.getAllPools();

  // Filter by minimum score / 按最低分数过滤
  if (minScore) {
    pools = pools.filter(p => p.rugScore >= parseInt(minScore));
  }

  // Limit results / 限制结果数量
  if (limit) {
    pools = pools.slice(0, parseInt(limit));
  }

  res.json({
    count: pools.length,
    pools,
  });
});

/**
 * Get single pool details / 获取单个池详情
 */
app.get('/api/pools/:address', (req, res) => {
  const { address } = req.params;
  const pool = poolManager.getPool(address);

  if (!pool) {
    return res.status(404).json({ error: 'Pool not found / 池未找到' });
  }

  res.json(pool);
});

/**
 * Perform rug check on a pool / 对池执行 Rug 检测
 */
app.get('/api/pools/:address/rugcheck', async (req, res) => {
  try {
    const { address } = req.params;
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({ error: 'Token address required / 需要代币地址' });
    }

    const rugCheckService = getRugCheckService();
    const result = await rugCheckService.checkPool(address, token);

    res.json(result);
  } catch (error) {
    console.error('Rug check error / Rug 检测错误:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get high-score pools / 获取高分池
 */
app.get('/api/pools/top/:limit?', (req, res) => {
  const limit = parseInt(req.params.limit) || 10;
  const pools = poolManager.getTopPools(limit);

  res.json({
    count: pools.length,
    pools,
  });
});

// ===== Trade Routes =====
// ===== 交易路由 =====
app.use('/api', tradeRoutes);

// ===== Start Server =====
// ===== 启动服务器 =====

const server = app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   🎯 Meme Sniper Bot - Backend Server                   ║
║                                                          ║
║   Server running on: http://localhost:${PORT}           ║
║   Environment: ${process.env.NODE_ENV || 'development'}                    ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
  `);
});

// ===== WebSocket Server for Frontend =====
// ===== 前端 WebSocket 服务器 =====

const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('📡 New frontend WebSocket connection / 新的前端 WebSocket 连接');

  // Send current pools on connection / 连接时发送当前池
  const pools = poolManager.getTopPools(20);
  ws.send(JSON.stringify({
    type: 'initial',
    pools,
  }));

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message.toString());
      console.log('Received message / 收到消息:', data.type);

      // Handle different message types / 处理不同消息类型
      switch (data.type) {
        case 'subscribe':
          console.log('Client subscribed to updates / 客户端订阅更新');
          break;
        case 'getPools':
          ws.send(JSON.stringify({
            type: 'pools',
            pools: poolManager.getAllPools(),
          }));
          break;
      }
    } catch (error) {
      console.error('Error handling message / 处理消息错误:', error);
    }
  });

  ws.on('close', () => {
    console.log('📡 Frontend WebSocket disconnected / 前端 WebSocket 断开连接');
  });

  // Send welcome message / 发送欢迎消息
  ws.send(JSON.stringify({
    type: 'connected',
    message: 'Connected to Meme Sniper Bot WebSocket / 已连接到 Meme Sniper Bot WebSocket',
  }));
});

// Broadcast pool to all connected frontend clients / 向所有连接的前端客户端广播池
function broadcastPool(pool) {
  const message = JSON.stringify({
    type: 'newPool',
    pool,
  });

  wss.clients.forEach(client => {
    if (client.readyState === 1) { // WebSocket.OPEN
      client.send(message);
    }
  });
}

// ===== Initialize Helius WebSocket =====
// ===== 初始化 Helius WebSocket =====

async function initializeHeliusWebSocket() {
  const apiKey = process.env.HELIUS_API_KEY;

  if (!apiKey) {
    console.warn('⚠️ HELIUS_API_KEY not set. WebSocket monitoring disabled.');
    console.warn('⚠️ HELIUS_API_KEY 未设置。WebSocket 监控已禁用。');
    console.warn('Set HELIUS_API_KEY in .env to enable pool monitoring.');
    console.warn('在 .env 中设置 HELIUS_API_KEY 以启用池监控。');
    return;
  }

  try {
    const heliusWs = getHeliusWebSocket(apiKey);

    // Connect to Helius / 连接到 Helius
    await heliusWs.connect();

    // Subscribe to new pool events / 订阅新池事件
    heliusWs.subscribeToNewPools();

    // Handle new pool discoveries / 处理新池发现
    heliusWs.onNewPool(async (pool) => {
      console.log(`🔥 New pool discovered: ${pool.tokenSymbol}/SOL`);

      // Perform rug check / 执行 Rug 检测
      try {
        const rugCheckService = getRugCheckService();
        const rugResult = await rugCheckService.checkPool(pool.address, pool.tokenAddress);

        // Merge rug check results into pool data / 合并 Rug 检测结果到池数据
        const enrichedPool = {
          ...pool,
          rugScore: rugResult.rugScore,
          riskLevel: rugResult.riskLevel,
          warnings: rugResult.warnings,
          recommendations: rugResult.recommendations,
          rugChecked: true,
        };

        // Store pool / 存储池
        poolManager.addPool(enrichedPool);

        // Broadcast to frontend / 广播到前端
        broadcastPool(enrichedPool);

        // Send Telegram notification for high-score pools / 为高分池发送 Telegram 通知
        if (enrichedPool.rugScore >= 70) {
          try {
            const notifier = getNotifier();
            if (notifier && getBot()) {
              const result = await notifier.sendPoolAlert(enrichedPool);
              console.log(`📢 Telegram notification sent: ${result.notified} users notified / ${result.notified} 个用户收到通知`);
            }
          } catch (error) {
            console.error('Failed to send Telegram notification / 发送 Telegram 通知失败:', error.message);
          }
        }

        // Log result / 记录结果
        console.log(`✅ Pool analyzed: Score ${rugResult.rugScore}/100 (${rugResult.riskLevel})`);

      } catch (error) {
        console.error('Error analyzing pool / 分析池错误:', error);
        // Still store pool even if rug check fails / 即使 Rug 检测失败也存储池
        poolManager.addPool(pool);
        broadcastPool(pool);
      }
    });

  } catch (error) {
    console.error('❌ Failed to initialize Helius WebSocket / 初始化 Helius WebSocket 失败:', error);
  }
}

// Initialize Helius WebSocket after server starts / 服务器启动后初始化 Helius WebSocket
setTimeout(() => {
  initializeHeliusWebSocket();
}, 2000);

// ===== Initialize Telegram Bot =====
// ===== 初始化 Telegram 机器人 =====

function initializeTelegramBot() {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;

  if (!botToken) {
    console.warn('⚠️ TELEGRAM_BOT_TOKEN not set. Telegram bot disabled.');
    console.warn('⚠️ TELEGRAM_BOT_TOKEN 未设置。Telegram 机器人已禁用。');
    console.warn('Set TELEGRAM_BOT_TOKEN in .env to enable Telegram notifications.');
    console.warn('在 .env 中设置 TELEGRAM_BOT_TOKEN 以启用 Telegram 通知。');
    return;
  }

  try {
    startBot();
    console.log('✅ Telegram bot initialized / Telegram 机器人已初始化');
  } catch (error) {
    console.error('❌ Failed to initialize Telegram bot / 初始化 Telegram 机器人失败:', error);
  }
}

// Initialize Telegram bot after a delay / 延迟初始化 Telegram 机器人
setTimeout(() => {
  initializeTelegramBot();
}, 3000);

// ===== Graceful Shutdown / 优雅关闭 =====

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

export default app;

/**
 * Helius WebSocket Service
 * Helius WebSocket 服务
 *
 * Connects to Helius WebSocket API to subscribe to new pool events
 * 连接到 Helius WebSocket API 以订阅新池事件
 */

import WebSocket from 'ws';

/**
 * HeliusWebSocket class for managing WebSocket connection to Helius
 * 管理 Helius WebSocket 连接的类
 */
export class HeliusWebSocket {
  constructor(apiKey, wsUrl = null) {
    this.apiKey = apiKey;
    // Use Helius WebSocket URL / 使用 Helius WebSocket URL
    this.wsUrl = wsUrl || `wss://mainnet.helius-rpc.com/?api-key=${apiKey}`;
    this.ws = null;
    this.subscribers = [];
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
  }

  /**
   * Connect to Helius WebSocket
   * 连接到 Helius WebSocket
   */
  connect() {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(this.wsUrl);

        this.ws.on('open', () => {
          console.log('✅ Connected to Helius WebSocket / 已连接到 Helius WebSocket');
          this.isConnected = true;
          this.reconnectAttempts = 0;
          resolve();
        });

        this.ws.on('message', (data) => {
          this.handleMessage(data);
        });

        this.ws.on('error', (error) => {
          console.error('❌ WebSocket error / WebSocket 错误:', error);
          reject(error);
        });

        this.ws.on('close', () => {
          console.log('🔌 WebSocket disconnected / WebSocket 断开连接');
          this.isConnected = false;
          this.attemptReconnect();
        });

      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Subscribe to new pool creation events on Raydium and Orca
   * 订阅 Raydium 和 Orca 上的新池创建事件
   */
  subscribeToNewPools() {
    if (!this.isConnected) {
      throw new Error('WebSocket not connected / WebSocket 未连接');
    }

    // Subscribe to new pools on Raydium / 订阅 Raydium 新池
    this.subscribeToRaydiumPools();

    // Subscribe to new pools on Orca / 订阅 Orca 新池
    this.subscribeToOrcaPools();

    console.log('📡 Subscribed to new pool events / 已订阅新池事件');
  }

  /**
   * Subscribe to Raydium pool creation events
   * 订阅 Raydium 池创建事件
   */
  subscribeToRaydiumPools() {
    const subscription = {
      jsonrpc: '2.0',
      id: 1,
      method: 'subscription',
      params: {
        type: 'pool',
        commit: 'confirmed',
      }
    };

    this.ws.send(JSON.stringify(subscription));
    console.log('📡 Subscribed to Raydium pools / 已订阅 Raydium 池');
  }

  /**
   * Subscribe to Orca pool creation events
   * 订阅 Orca 池创建事件
   */
  subscribeToOrcaPools() {
    const subscription = {
      jsonrpc: '2.0',
      id: 2,
      method: 'subscription',
      params: {
        type: 'account',
        account: 'whirlpoolsConfig', // Orca whirlpools
        commit: 'confirmed',
      }
    };

    this.ws.send(JSON.stringify(subscription));
    console.log('📡 Subscribed to Orca pools / 已订阅 Orca 池');
  }

  /**
   * Handle incoming WebSocket messages
   * 处理传入的 WebSocket 消息
   */
  handleMessage(data) {
    try {
      const message = JSON.parse(data);

      // Parse pool creation event / 解析池创建事件
      if (this.isPoolCreationEvent(message)) {
        const pool = this.parsePoolData(message);
        this.broadcast(pool);
      }
    } catch (error) {
      console.error('Error handling message / 处理消息错误:', error);
    }
  }

  /**
   * Check if message is a pool creation event
   * 检查消息是否为池创建事件
   */
  isPoolCreationEvent(message) {
    // Check for various pool creation indicators
    // 检查各种池创建指示器
    return (
      message?.params?.result?.value?.data?.pool === 'raydium' ||
      message?.method === 'poolCreated' ||
      message?.type === 'new_pool'
    );
  }

  /**
   * Parse pool data from WebSocket message
   * 从 WebSocket 消息解析池数据
   */
  parsePoolData(message) {
    const data = message?.params?.result?.value?.data || message;

    return {
      address: data.poolAddress || data.address || '',
      tokenAddress: data.tokenMint || data.baseMint || '',
      tokenSymbol: data.symbol || data.tokenSymbol || 'UNKNOWN',
      tokenName: data.name || data.tokenName || 'Unknown Token',
      dex: data.dex || 'raydium',
      createdAt: Date.now(),
      initialLiquidity: this.parseLiquidity(data),
      currentLiquidity: this.parseLiquidity(data),
      isLiquidityLocked: false, // Will be checked by RugCheck service
      rugScore: 0, // Will be calculated by RugCheck service
      holderCount: 0, // Will be fetched by RugCheck service
      riskLevel: 'medium', // Will be determined by RugCheck service
      socialSignal: 'weak', // Will be determined by social analysis
    };
  }

  /**
   * Parse liquidity from pool data
   * 从池数据解析流动性
   */
  parseLiquidity(data) {
    // Try to get liquidity in various formats
    // 尝试获取各种格式的流动性
    const liquidity =
      data.liquidity ||
      data.initialLiquidity ||
      data.tvl ||
      0;

    return parseFloat(liquidity) || 0;
  }

  /**
   * Broadcast new pool to all subscribers
   * 向所有订阅者广播新池
   */
  broadcast(pool) {
    this.subscribers.forEach(callback => {
      try {
        callback(pool);
      } catch (error) {
        console.error('Error in subscriber callback / 订阅者回调错误:', error);
      }
    });
  }

  /**
   * Subscribe to pool events
   * 订阅池事件
   */
  onNewPool(callback) {
    this.subscribers.push(callback);
  }

  /**
   * Unsubscribe from pool events
   * 取消订阅池事件
   */
  offNewPool(callback) {
    this.subscribers = this.subscribers.filter(cb => cb !== callback);
  }

  /**
   * Attempt to reconnect to WebSocket
   * 尝试重新连接 WebSocket
   */
  attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);

      console.log(`🔄 Reconnecting in ${delay}ms... (Attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);

      setTimeout(() => {
        this.connect().then(() => {
          if (this.isConnected) {
            this.subscribeToNewPools();
          }
        }).catch(error => {
          console.error('Reconnect failed / 重连失败:', error);
        });
      }, delay);
    } else {
      console.error('❌ Max reconnect attempts reached / 达到最大重连次数');
    }
  }

  /**
   * Disconnect from WebSocket
   * 断开 WebSocket 连接
   */
  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
      this.isConnected = false;
    }
  }
}

/**
 * Create a singleton instance for the application
 * 为应用创建单例实例
 */
let heliusWsInstance = null;

/**
 * Get or create Helius WebSocket instance
 * 获取或创建 Helius WebSocket 实例
 */
export function getHeliusWebSocket(apiKey) {
  if (!heliusWsInstance) {
    heliusWsInstance = new HeliusWebSocket(apiKey);
  }
  return heliusWsInstance;
}

export default HeliusWebSocket;

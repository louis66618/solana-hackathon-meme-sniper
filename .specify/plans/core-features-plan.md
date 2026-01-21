# Meme Sniper Bot - 技术实施方案 / Implementation Plan

> 本文件描述如何实现 Meme Sniper Bot 的核心功能
> This file describes how to implement the core features of Meme Sniper Bot

---

## 📋 方案概述 / Plan Overview

**功能名称**: Meme Sniper Bot for Solana
**规格文档**: `.specify/specifications/core-features.md`
**创建日期**: 2026-01-21

---

## 🏗️ 技术栈 / Tech Stack

| 层 Layer | 技术 Technology | 版本 Version |
|---------|----------------|-------------|
| **Frontend** | React + Vite + TailwindCSS | React 18, Vite 5 |
| **Backend** | Node.js + Express | Node 18+, Express 4 |
| **Blockchain** | Solana Web3.js | ^1.95.0 |
| **Real-time** | Helius WebSocket | - |
| **Trading** | Jupiter API | v6 |
| **Bot** | node-telegram-bot-api | ^0.66.0 |
| **Data** | Redis (optional) | - |

---

## 🏛️ 系统架构 / System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │ Pool List   │  │ Pool Detail │  │ Buy Panel   │             │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘             │
│         │                │                │                     │
│         └────────────────┴────────────────┘                     │
│                          │                                     │
│                   WebSocket API                                 │
└──────────────────────────┼─────────────────────────────────────┘
                           │
                           │ HTTP + WebSocket
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Backend (Express)                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │
│  │ WebSocket   │  │ Rug Check   │  │ Jupiter API │             │
│  │ Handler     │  │ Service     │  │ Service     │             │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘             │
│         │                │                │                     │
└─────────┼────────────────┼────────────────┼─────────────────────┘
          │                │                │
          ▼                ▼                ▼
    ┌──────────┐    ┌──────────┐    ┌──────────┐
    │ Helius   │    │ Solana   │    │ Jupiter  │
    │ WebSocket│    │ RPC      │    │ API      │
    └──────────┘    └──────────┘    └──────────┘
```

---

## 📁 项目结构 / Project Structure

```
solana-hackathon-meme-sniper/
├── src/
│   ├── backend/                    # 后端服务 / Backend
│   │   ├── index.js               # 服务器入口 / Server entry
│   │   ├── routes/                # API 路由 / API routes
│   │   │   ├── pools.js          # 池相关 API / Pool APIs
│   │   │   └── trade.js          # 交易相关 API / Trade APIs
│   │   ├── services/              # 业务逻辑 / Business logic
│   │   │   ├── websocket.js      # WebSocket 服务 / WebSocket service
│   │   │   ├── rugcheck.js       # Rug 检测 / Rug detection
│   │   │   ├── helius.js         # Helius API 封装 / Helius wrapper
│   │   │   └── jupiter.js        # Jupiter API 封装 / Jupiter wrapper
│   │   └── utils/                 # 工具函数 / Utilities
│   │       ├── constants.js      # 常量定义 / Constants
│   │       ├── scoring.js        # 评分算法 / Scoring algorithm
│   │       └── logger.js         # 日志工具 / Logger
│   │
│   ├── frontend/                   # 前端应用 / Frontend
│   │   ├── main.jsx              # 应用入口 / App entry
│   │   ├── App.jsx               # 主组件 / Main component
│   │   ├── components/           # UI 组件 / UI components
│   │   │   ├── PoolList.jsx     # 池列表 / Pool list
│   │   │   ├── PoolCard.jsx     # 池卡片 / Pool card
│   │   │   ├── BuyModal.jsx     # 买入弹窗 / Buy modal
│   │   │   └── AlertPanel.jsx   # 警报面板 / Alert panel
│   │   ├── hooks/                # React Hooks
│   │   │   ├── useWebSocket.js  # WebSocket hook
│   │   │   └── useWallet.js     # 钱包 hook / Wallet hook
│   │   └── styles/               # 样式文件 / Styles
│   │       └── index.css        # 全局样式 / Global styles
│   │
│   └── bot/                        # Telegram 机器人 / Telegram Bot
│       ├── index.js              # Bot 入口 / Bot entry
│       └── handlers.js           # 消息处理 / Message handlers
│
├── index.html                     # HTML 模板 / HTML template
├── vite.config.js                 # Vite 配置 / Vite config
├── tailwind.config.js             # Tailwind 配置 / Tailwind config
└── package.json
```

---

## 🔧 核心模块设计 / Core Module Design

### 1. WebSocket 服务 / WebSocket Service

**文件**: `src/backend/services/websocket.js`

**职责**:
- 连接 Helius WebSocket
- 订阅新池创建事件
- 解析池数据
- 推送到前端

**核心代码结构**:

```javascript
// WebSocket 服务结构
class HeliusWebSocket {
  constructor(wsUrl, apiKey) {
    this.wsUrl = wsUrl;
    this.apiKey = apiKey;
    this.ws = null;
    this.subscribers = [];
  }

  // 连接 WebSocket
  connect() { }

  // 订阅新池事件
  subscribeToNewPools() { }

  // 解析池数据
  parsePoolData(data) { }

  // 广播给订阅者
  broadcast(pool) { }
}
```

---

### 2. Rug Check 服务 / Rug Check Service

**文件**: `src/backend/services/rugcheck.js`

**职责**:
- 检查代币权限 (mint, freeze)
- 检查流动性锁定
- 计算风险评分 (0-100)

**评分算法**:

```javascript
// Rug Check 评分逻辑
function calculateRugScore(checks) {
  let score = 100;

  // 铸造权限未撤销 -30分
  if (!checks.mintAuthorityRevoked) score -= 30;

  // 冻结权限未撤销 -20分
  if (!checks.freezeAuthorityRevoked) score -= 20;

  // 流动性未锁定 -40分
  if (!checks.liquidityLocked) score -= 40;

  // 持有人少于10个 -10分
  if (checks.holderCount < 10) score -= 10;

  return Math.max(0, score);
}
```

---

### 3. Jupiter 交易服务 / Jupiter Trading Service

**文件**: `src/backend/services/jupiter.js`

**职责**:
- 获取交易报价
- 构建交易
- 执行交易

**API 集成**:

```javascript
// Jupiter API 集成
class JupiterService {
  // 获取报价 / Get quote
  async getQuote(inputMint, outputMint, amount) { }

  // 构建交易 / Build transaction
  async buildSwapTransaction(quoteResponse) { }

  // 执行交易 / Execute transaction
  async executeTransaction(transaction, wallet) { }
}
```

---

### 4. 前端组件 / Frontend Components

**PoolList.jsx** - 池列表组件:

```javascript
// 池列表结构
function PoolList() {
  const [pools, setPools] = useState([]);

  // 使用 WebSocket hook 接收实时数据
  const { pools: livePools } = useWebSocket();

  return (
    <div className="pool-list">
      {livePools.map(pool => (
        <PoolCard key={pool.address} pool={pool} />
      ))}
    </div>
  );
}
```

**PoolCard.jsx** - 池卡片组件:

```javascript
// 池卡片显示信息
function PoolCard({ pool }) {
  return (
    <div className={`pool-card risk-${pool.riskLevel}`}>
      <h3>{pool.tokenSymbol}/SOL</h3>
      <p>Liquidity: ${pool.liquidity}</p>
      <p>Rug Score: {pool.rugScore}/100</p>
      <button>Buy</button>
    </div>
  );
}
```

---

## 🔄 数据流 / Data Flow

### 新池发现流程 / New Pool Discovery Flow

```
1. Helius WebSocket 接收新池事件
   ↓
2. 解析池数据 (地址、代币、流动性)
   ↓
3. 执行 Rug Check (检查权限、计算评分)
   ↓
4. 通过 WebSocket 推送到前端
   ↓
5. 前端 PoolList 更新，显示新池卡片
```

### 买入流程 / Buy Flow

```
1. 用户点击 "Buy" 按钮
   ↓
2. 连接钱包 (Phantom)
   ↓
3. 调用 Jupiter API 获取报价
   ↓
4. 显示交易确认弹窗 (价格、滑点)
   ↓
5. 用户确认后签名交易
   ↓
6. 发送到 Solana 网络
   ↓
7. 显示交易结果
```

---

## 📡 API 端点设计 / API Endpoints

### 后端 API / Backend APIs

| 端点 Endpoint | 方法 Method | 描述 Description |
|--------------|------------|-----------------|
| `/api/pools` | GET | 获取最新池列表 / Get latest pools |
| `/api/pools/:address` | GET | 获取池详情 / Get pool details |
| `/api/rugcheck/:address` | GET | 执行 Rug 检查 / Perform rug check |
| `/api/quote` | POST | 获取交易报价 / Get swap quote |
| `/api/swap` | POST | 执行交易 / Execute swap |

### WebSocket 事件 / WebSocket Events

| 事件 Event | 数据 Data | 描述 Description |
|----------|---------|-----------------|
| `pool:discovered` | Pool object | 新池被发现 / New pool discovered |
| `pool:updated` | Pool object | 池数据更新 / Pool data updated |
| `alert:high-score` | Pool object | 高分池警报 / High score pool alert |

---

## 🔐 安全考虑 / Security Considerations

1. **私钥管理 / Private Key Management**
   - 永不硬编码私钥 / Never hardcode private keys
   - 使用环境变量 / Use environment variables
   - 用户钱包交易需签名 / User wallet requires signature

2. **API 密钥 / API Keys**
   - Helius API Key via env var
   - Jupiter API (public, no key needed)
   - Telegram Bot Token via env var

3. **输入验证 / Input Validation**
   - 验证所有用户输入 / Validate all user inputs
   - 检查代币地址格式 / Check token address format
   - 限制交易金额 / Limit transaction amounts

---

## 🧪 测试策略 / Testing Strategy

| 测试类型 Type | 工具 Tool | 覆盖 Coverage |
|-------------|----------|--------------|
| 单元测试 Unit Tests | Vitest | 核心函数 / Core functions |
| 集成测试 Integration Tests | Supertest | API 端点 / API endpoints |
| E2E 测试 E2E Tests | Playwright | 用户流程 / User flows |

---

## 📦 依赖安装 / Dependencies Installation

```bash
# 后端依赖 / Backend dependencies
npm install express ws @solana/web3.js axios dotenv

# 前端依赖 / Frontend dependencies
npm install react react-dom
npm install -D vite @vitejs/plugin-react tailwindcss

# Telegram Bot / Telegram Bot
npm install node-telegram-bot-api

# 开发依赖 / Dev dependencies
npm install -D vitest supertest @types/node
```

---

## 🚀 部署计划 / Deployment Plan

| 组件 Component | 平台 Platform | 说明 Notes |
|--------------|--------------|-----------|
| Frontend | Vercel / Netlify | 静态部署 / Static deployment |
| Backend | Railway / Render | Node.js 服务器 / Node.js server |
| Bot | 任何支持 Node 的平台 / Any Node.js platform | 长期运行进程 / Long-running process |

---

## 📝 实施步骤总结 / Implementation Steps Summary

1. **Phase 1: 项目初始化**
   - 创建项目结构
   - 安装依赖
   - 配置 Vite + Tailwind

2. **Phase 2: 后端核心**
   - Express 服务器
   - WebSocket 连接
   - Rug Check 算法

3. **Phase 3: 前端界面**
   - 基础布局
   - PoolList 组件
   - PoolCard 组件

4. **Phase 4: 交易功能**
   - Jupiter API 集成
   - 钱包连接
   - 买入流程

5. **Phase 5: Telegram Bot**
   - Bot 设置
   - 通知功能

6. **Phase 6: 测试与部署**
   - 功能测试
   - 部署到生产环境

---

**Plan Version**: 1.0
**Created**: 2026-01-21
**Next**: 创建 Tasks 文件 / Create Tasks document

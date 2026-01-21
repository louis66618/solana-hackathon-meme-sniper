# 🎯 Meme Sniper Bot - Solana Trading Bot

> Solana 线上黑客松 2026 - Trading & Strategy Bots 赛道
> Solana Online Hackathon 2026 - Trading & Strategy Bots Track

## 📖 项目简介 / Project Overview

**项目名称**: Meme Sniper Bot for Solana

**一句话描述**: 实时监控 Solana 上新的 Meme 币池，快速分析并提供狙击建议的工具

**核心价值**:
- 帮助用户提前发现潜力 Meme 币
- 自动检测 Rug Pull 风险
- 一键买入功能
- 实时 Telegram 通知

---

## 🏆 黑客松信息 / Hackathon Info

| 项目 | 详情 |
|------|------|
| **主办方** | @trendsdotfun & @Solana_zh |
| **赛道** | Trading & Strategy Bots (交易与策略机器人) |
| **提交截止** | 2026年1月28日 香港 19:00 |
| **奖金池** | 20,000 USDC + 5,000 USDC 权益 |

---

## 🚀 快速开始 / Quick Start

```bash
# 安装依赖 / Install dependencies
npm install

# 配置环境变量 / Configure environment
cp .env.example .env

# 启动开发服务器 / Start dev server
npm run dev

# 启动 WebSocket 监控 / Start WebSocket monitoring
npm run monitor
```

---

## 📁 项目结构 / Project Structure

```
solana-hackathon-meme-sniper/
├── MEMORY.md           # 🧠 AI 记忆文件 - 继续对话必读
├── README.md           # 📖 项目说明
├── .env.example        # 🔐 环境变量模板
├── package.json        # 📦 项目配置
│
├── src/
│   ├── backend/        # 🔙 后端服务
│   │   ├── server.js       # Express 服务器
│   │   ├── websocket.js    # Helius WebSocket 连接
│   │   ├── parser.js       # 池数据解析
│   │   ├── rugcheck.js     # Rug 检测算法
│   │   └── scanner.js      # 扫描器核心逻辑
│   │
│   ├── frontend/       # 🎨 前端界面
│   │   ├── App.jsx         # 主应用组件
│   │   ├── components/
│   │   │   ├── PoolList.jsx    # 池列表
│   │   │   ├── PoolCard.jsx    # 池卡片
│   │   │   ├── Dashboard.jsx   # 仪表盘
│   │   │   └── AlertPanel.jsx  # 警报面板
│   │   └── hooks/
│   │       └── useWebSocket.js # WebSocket Hook
│   │
│   ├── bot/            # 🤖 Telegram 机器人
│   │   ├── index.js        # Bot 入口
│   │   └── handlers.js     # 消息处理
│   │
│   └── utils/          # 🛠️ 工具函数
│       ├── solana.js       # Solana 相关工具
│       ├── scoring.js      # 评分算法
│       └── constants.js    # 常量定义
│
└── docs/               # 📚 文档
    ├── API.md              # API 文档
    └── SUBMISSION.md       # 提交指南
```

---

## 🔧 技术栈 / Tech Stack

| 层 Layer | 技术 Technology |
|---------|----------------|
| **Frontend** | React + Vite + TailwindCSS |
| **Backend** | Node.js + Express |
| **Blockchain** | Solana Web3.js + Helius RPC |
| **Real-time** | WebSocket (Helius streaming) |
| **Data** | Redis (缓存) |
| **Bot** | Telegram Bot API |

---

## 📋 开发计划 / Development Timeline

| Day | 任务 Task | 状态 Status |
|-----|----------|-------------|
| **Day 1** | Setup project, connect Helius WebSocket | ⏳ Todo |
| **Day 2** | Parse pool data, basic rug check | ⏳ Todo |
| **Day 3** | Build dashboard UI | ⏳ Todo |
| **Day 4** | Add filtering & scoring system | ⏳ Todo |
| **Day 5** | Implement buy functionality | ⏳ Todo |
| **Day 6** | Telegram bot notifications | ⏳ Todo |
| **Day 7** | Testing, documentation, submission | ⏳ Todo |

---

## 🎯 核心功能 / Core Features

### 1. 实时池监控 / Real-time Pool Monitoring
- 订阅 Helius WebSocket，实时获取新创建的 Raydium/Orca 池
- 解析池地址、代币信息、流动性等数据

### 2. 快速分析 / Quick Analysis
- 流动性检查 - 判断是否有足够的初始流动性
- 持有人分析 - 检查代币分布是否集中
- Rug 检测 - 检测可迁移流动性、铸造权限等风险
- 社交信号 - 分析 Twitter 上的讨论热度

### 3. 智能评分 / Smart Scoring
- 综合各项指标给出 0-100 的安全评分
- 按评分排序，优先推荐高质量池

### 4. 一键买入 / One-Click Buy
- 集成 Jupiter API，一键完成交易
- 支持设置滑点和优先费用

### 5. Telegram 通知 / Telegram Alerts
- 发现高潜力池时即时推送
- 支持自定义警报条件

---

## 📊 界面预览 / UI Preview

```
┌─────────────────────────────────────────────────────┐
│  🎯 Meme Sniper Bot - Solana Alpha Hunter           │
├─────────────────────────────────────────────────────┤
│                                                       │
│  📡 LIVE POOLS                    [Filter] [Sort]    │
│  ───────────────────────────────────────────────    │
│                                                       │
│  🔥 NEW! BONK/SOL         Liquidity: $50K            │
│     Created: 2m ago      Holders: 156    [BUY]      │
│     Rug Score: 95/100    Social: 🟢 Strong          │
│                                                       │
│  🔥 NEW! WIF/SOL         Liquidity: $120K           │
│     Created: 5m ago      Holders: 423    [BUY]      │
│     Rug Score: 88/100    Social: 🟡 Medium          │
│                                                       │
│  ⚠️ RISKY! SHIBA/SOL     Liquidity: $8K             │
│     Created: 8m ago      Holders: 12     [SKIP]     │
│     Rug Score: 35/100    Social: 🔴 Weak            │
│                                                       │
├─────────────────────────────────────────────────────┤
│  📊 My Positions          🔔 Alerts (3)              │
│  ──────────────────       ─────────────              │
│  BONK: +45%              • WIF liquidity spike!     │
│  WIF:  +12%              • New whale detected       │
│                                                       │
└─────────────────────────────────────────────────────┘
```

---

## 🔐 环境变量 / Environment Variables

```bash
# Solana RPC / Solana RPC端点
SOLANA_RPC_URL=https://your-rpc-url.com
HELIUS_API_KEY=your_helius_api_key
HELIUS_WSS_URL=wss://your-helius-wss-url.com

# Wallet / 钱包
PRIVATE_KEY=your_private_key

# Jupiter API / Jupiter交易API
JUPITER_API_URL=https://quote-api.jup.ag/v6

# Telegram Bot / Telegram机器人
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id

# Database / 数据库
REDIS_URL=redis://localhost:6379
```

---

## 📚 参考资源 / References

- [Solana Web3.js Docs](https://solana.com/docs)
- [Helius WebSocket API](https://www.helius.dev/docs)
- [Jupiter API](https://station.jup.ag/docs)
- [Raydium SDK](https://github.com/raydium-io/raydium-sdk)

---

## 👥 团队 / Team

- **开发者**: Louis (louis66618@gmail.com)
- **赛道**: Trading & Strategy Bots

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**Summary**:
- ✅ Free to use for personal and commercial projects
- ✅ Free to modify and distribute
- ✅ No warranty provided (use at your own risk)

### ⚠️ Disclaimer

This tool is for educational and informational purposes only. Using this software for trading involves significant financial risk, and you are solely responsible for your trading decisions. The authors are not responsible for any financial losses incurred through the use of this software.

**本软件仅供教育和信息用途。使用本软件进行交易涉及重大财务风险，您需自行承担交易责任。作者不对因使用本软件而造成的任何财务损失负责。**

---

*开始日期: 2026-01-21*
*目标提交: 2026-01-28*

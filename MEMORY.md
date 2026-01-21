# 🧠 项目记忆 / Project Memory

> 本文件记录项目的所有对话历史，作为 AI 助手的"长期记忆"
> This file records all conversation history as AI assistant's "long-term memory"

---

## 📅 会话时间线 / Session Timeline

### 🗓️ Session #1 - 2026-01-21

#### 📋 项目背景 / Project Background

**黑客松信息 / Hackathon Info:**
- **活动**: Solana 线上黑客松 2026 / Solana Online Hackathon 2026
- **主办方**: @trendsdotfun (Trends) & @Solana_zh (Solana 中文社区)
- **奖金池**: 20,000 USDC + 5,000 USDC 开发者权益
- **启动时间**: 2026年1月20日 香港 19:00
- **提交截止**: 2026年1月28日 香港 19:00

**参赛口号 / Slogan:**
> "赢了马到成功，没赢马上下海！"
> "Win and succeed, lose and dive right in!"

---

#### 🎯 赛道分析与选择 / Track Analysis & Selection

我们分析了 4 个赛道的 12-20 个热门项目：

**Track 1: Trading & Strategy Bots (交易与策略机器人)**
- Jupiter Aggregator - DEX 聚合器
- Jito MEV Bot - MEV 保护
- Atomic Arbitrage Bot - 原子套利
- Looping Arbitrage Bot - 杠杆套利
- Copy Trading Bot - 跟单交易

**Track 2: Consumer & Entertainment (消费与娱乐应用)**
- Play-to-Earn Game - 边玩边赚
- NFT + DePIN 结合 - NFT 代表物理设备
- Social Trading App - 社交交易
- Fitness Reward App - 运动赚取代币
- Mini-Game Platform - 轻量小游戏

**Track 3: Alpha Hunter Tools (Alpha 挖掘工具)** ⭐ **选中赛道**
- DEX Screener - 实时链上数据监控
- Birdeye - 代币价格追踪
- GMGN.ai - 智能链上分析
- **Meme Sniper Bot** - 提前发现新代币 ⭐ **选中项目**
- Whale Wallet Tracker - 追踪大户钱包

**Track 4: Internet Capital Market (ICM) (互联网资本市场)**
- Trends.fun - 社交内容代币化
- Prediction Market - 预测市场
- Info Tokenization - 信息资产代币化
- Social Trading ICM - 社交交易 ICM
- Attention Economy - 注意力经济代币

---

#### 🏆 最终选择 / Final Selection

**项目名称**: Meme Sniper Bot for Solana

**选择理由:**
- ✅ 难度适中（⭐⭐⭐）- API 简单，逻辑清晰
- ✅ 热门极高（📊📊📊📊📊）- Meme 币是 2026 最热话题
- ✅ 实用价值高 - 真实用户需求，可以真的赚钱
- ✅ 展示效果好 - 可视化强，评委一眼看懂
- ✅ 可扩展性强 - 后续可加更多功能

**参赛赛道**: Alpha Hunter Tools (Alpha 挖掘工具)

---

#### 📋 项目蓝图 / Project Blueprint

**核心功能 Core Features:**
```
🔍 Meme Sniper Bot for Solana
├── 📡 Real-time Pool Monitoring (实时池监控)
│   └── Subscribe to new Raydium/Orca pools
├── ⚡ Quick Analysis (快速分析)
│   ├── Liquidity check (流动性检查)
│   ├── Holder analysis (持有人分析)
│   ├── Rug check (Rug 检测)
│   └── Social signal (社交信号)
├── 🎯 Auto-Snipe (自动狙击)
│   └── One-click buy (一键买入)
├── 📊 Dashboard (仪表盘)
│   ├── Live pool feed (实时池信息)
│   ├── Alert system (警报系统)
│   └── Profit tracking (收益追踪)
└── 🔔 Telegram Bot (Telegram 机器人)
    └── Instant notifications (即时通知)
```

**技术栈 Tech Stack:**
| 层 Layer | 技术 Technology |
|---------|----------------|
| Frontend | React + Vite + TailwindCSS |
| Backend | Node.js + Express |
| Blockchain | Solana Web3.js + Helius RPC |
| Real-time | WebSocket (Helius streaming) |
| Data | Redis (缓存) + PostgreSQL |
| Bot | Telegram Bot API |

**开发时间线 Timeline (7天完成):**
| Day | 任务 Task |
|-----|----------|
| Day 1 | Setup project, connect Helius WebSocket |
| Day 2 | Parse pool data, basic rug check |
| Day 3 | Build dashboard UI |
| Day 4 | Add filtering & scoring system |
| Day 5 | Implement buy functionality |
| Day 6 | Telegram bot notifications |
| Day 7 | Testing, documentation, submission |

---

#### 🎨 界面设计参考 / UI Reference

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

#### 💰 预期收益 / Expected Rewards

| 奖项 Prize | 金额 Amount |
|------------|-------------|
| 黑客松王者 Hackathon King | 4,000 USDC |
| Alpha Hunter 第一名 1st Place | 1,300 USDC |
| 各赛道第二名 2nd Place | 800 USDC |
| 各赛道第三名 3rd Place | 400 USDC |
| 最佳气氛组 Best Vibes | 250 USDC × 4 |
| 开发者权益 Developer Benefits | 5,000 USDC value |

---

#### 📚 参考资源 / References

**技术文档:**
- [Solana Web3.js Docs](https://solana.com/docs)
- [Helius WebSocket API](https://www.helius.dev/docs)
- [Jupiter API](https://station.jup.ag/docs)
- [Raydium SDK](https://github.com/raydium-io/raydium-sdk)

**灵感来源:**
- [DEX Screener](https://dexscreener.com/solana)
- [Birdeye](https://birdeye.so/)
- [GMGN.ai](https://gmgn.ai/)

**黑客松信息:**
- Twitter: @trendsdotfun, @Solana_zh
- Submission: Post on X (Twitter) with tags

---

#### 📝 下一步行动 / Next Steps

- [ ] Day 1: 创建项目脚手架
- [ ] Day 1: 连接 Helius WebSocket
- [ ] Day 1: 订阅新池事件
- [ ] Day 2: 解析池数据
- [ ] Day 2: 实现 Rug check 算法
- [ ] Day 3: 构建 Dashboard UI
- [ ] Day 4: 添加过滤和评分系统
- [ ] Day 5: 实现买入功能
- [ ] Day 6: Telegram 机器人通知
- [ ] Day 7: 测试和提交

---

#### 👥 用户信息 / User Profile

- **角色**: Web3 小白 / Web3 Beginner (CET-4 English level)
- **目标**: 完成 Solana 黑客松，提交毕业作业
- **导师**: Claude (扮演 Web3 经验丰富的导师角色)
- **沟通风格**: 英文 + 中文双语，帮助学习英语

---

## 🔄 继续对话指南 / Resume Conversation Guide

**下次继续时，请说:**
```
我在 solana-hackathon-meme-sniper 项目目录，继续之前的工作
```

**或者直接说:**
```
继续我们的 Meme Sniper Bot 项目
```

我会读取 MEMORY.md 文件，快速回顾之前的内容，然后继续推进项目！

---

---

### 🗓️ Session #2 - 2026-01-21 (下午 / Afternoon)

#### 🛠️ Spec Kit 集成 / Spec Kit Integration

**任务目标**: 调查并集成 GitHub Spec Kit 到项目中
**Task Goal**: Research and integrate GitHub Spec Kit into the project

#### 📚 Spec Kit 是什么？/ What is Spec Kit?

**Spec Kit** 是 GitHub 开源的 **规格驱动开发 (Spec-Driven Development, SDD)** 工具包。

**Spec Kit** is GitHub's open-source **Spec-Driven Development (SDD)** toolkit.

**核心理念 / Core Philosophy**:
```
Vibe Coding:    想到就写 → 瞎猜需求 → 随意改
Spec-Driven:    Constitution → Specify → Plan → Tasks → Implement
```

#### ⚙️ 安装完成 / Installation Complete

1. **UV 包管理器**: 已安装到 `C:\Users\27894\.local\bin\uv.exe`
2. **Spec Kit CLI**: 已安装 `specify-cli v0.0.22`
3. **项目结构**: 已创建 `.specify/` 目录

#### 📁 创建的文件 / Created Files

```
.specify/
├── constitution.md          # 📜 项目宪法
├── specifications/
│   └── core-features.md     # 📝 核心功能规格
├── plans/                   # 📋 技术方案 (待创建)
├── tasks/                   # ✅ 任务清单 (待创建)
└── README.md               # 📖 使用指南
```

#### 🔑 Spec Kit 核心命令 / Core Commands

| 命令 Command | 作用 Purpose | 文件位置 Location |
|-------------|-------------|------------------|
| `/speckit.constitution` | 定义项目原则 | `.specify/constitution.md` |
| `/speckit.specify` | 描述要构建什么 (WHAT) | `.specify/specifications/*.md` |
| `/speckit.plan` | 制定技术方案 (HOW) | `.specify/plans/*.md` |
| `/speckit.tasks` | 分解任务清单 | `.specify/tasks/*.md` |

#### 📋 已创建的规格文档 / Created Specification

**core-features.md** - 核心功能规格包含：

1. **功能概述**: Meme 币狙击机器人的完整描述
2. **用户故事**: 4 个核心用户故事
   - 实时发现新池
   - 风险评估
   - 快速交易
   - 即时通知
3. **验收标准**: 5 大核心功能的详细验收标准
4. **数据模型**: TypeScript 接口定义
5. **UI/UX 设计**: 完整的界面布局和交互设计

#### 🎯 项目宪法要点 / Constitution Highlights

**核心原则 / Core Principles**:
1. 安全第一 - 永不硬编码私钥
2. 用户体验至上 - 界面简洁直观
3. 代码质量 - TypeScript 严格模式，测试覆盖率 > 70%
4. 性能优先 - WebSocket 实时，低延迟

**禁止实践 / Prohibited Practices**:
- ❌ 硬编码私钥
- ❌ 提交 .env 到 Git
- ❌ 跳过 Rug Check
- ❌ 使用 any 类型

#### 🔄 Spec Kit 工作流 / Spec Kit Workflow

```
Constitution (项目宪法)
    ↓
Specify (功能规格 - WHAT)
    ↓
Plan (技术方案 - HOW)
    ↓
Tasks (任务清单)
    ↓
Implement (实施)
    ↓
Review (审查)
```

#### 📚 Spec Kit 参考资源 / Spec Kit Resources

- [GitHub 官方仓库](https://github.com/github/spec-kit)
- [官方博客介绍](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai/)
- [微软开发教程](https://developer.microsoft.com/blog/spec-driven-development-spec-kit/)
- [中文实战教程](https://zhuanlan.zhihu.com/p/1959040296479339345)

#### ✅ 本次会话完成 / Completed in This Session

- [x] 调查 Spec Kit 的功能和用途
- [x] 安装 UV 包管理器
- [x] 安装 Spec Kit CLI (specify-cli)
- [x] 创建 `.specify` 目录结构
- [x] 编写项目宪法 (constitution.md)
- [x] 编写核心功能规格 (core-features.md)
- [x] 更新 MEMORY.md

#### 📝 下一步计划 / Next Steps

使用 Spec Kit 工作流继续开发：

1. **Plan**: 为核心功能创建技术实施方案
2. **Tasks**: 分解为可执行的开发任务
3. **Implement**: 开始编写代码

---

*最后更新: 2026-01-21*
*Status: Spec Kit 已集成，功能规格已完成 / Spec Kit integrated, specification complete*

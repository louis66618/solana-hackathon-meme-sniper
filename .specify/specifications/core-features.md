# Meme Sniper Bot - 核心功能规格 / Core Features Specification

> 本规格描述 Meme Sniper Bot 的核心功能需求
> This specification describes the core feature requirements for Meme Sniper Bot

---

## 📋 功能概述 / Feature Overview

**功能名称 / Feature Name**: Solana Meme Coin Sniper Bot / Solana Meme 币狙击机器人

**一句话描述 / One-Line Description**:
实时监控 Solana 链上新创建的 Meme 币池，智能分析并提供狙击建议的工具
A tool that monitors newly created Meme coin pools on Solana in real-time, intelligently analyzes them, and provides sniping recommendations

**赛道 / Track**: Alpha Hunter Tools (Alpha 挖掘工具)

---

## 🎯 为什么需要这个功能？/ Why This Feature?

### 痛点分析 / Pain Points

1. **发现滞后 / Late Discovery**
   - 新的 Meme 币池创建后，普通用户很难第一时间发现
   - 错过最佳入场时机

2. **风险难辨 / Hard to Assess Risk**
   - 无法快速判断新币是否是 Rug Pull
   - 不清楚流动性和持有人分布

3. **操作繁琐 / Complex Operations**
   - 需要手动切换多个 DEX 查询
   - 买入流程复杂，容易错过时机

### 解决方案 / Solution

一个集成的工具，提供：
- ✅ 实时监控新池
- ✅ 智能风险评分
- ✅ 一键买入功能
- ✅ 即时警报通知

---

## 👥 用户故事 / User Stories

### 故事 1: 实时发现 / Real-time Discovery

**作为**一名 Solana Meme 币交易者
**我想要**第一时间发现新创建的 Meme 币池
**以便**能够在早期进入并获得更高收益

**As** a Solana Meme coin trader
**I want** to discover newly created Meme coin pools immediately
**So that** I can enter early and get higher returns

---

### 故事 2: 风险评估 / Risk Assessment

**作为**一名谨慎的投资者
**我想要**在投资前了解新币的 Rug Pull 风险
**以便**避免投资诈骗项目

**As** a cautious investor
**I want** to know the Rug Pull risk of new coins before investing
**So that** I can avoid investing in scam projects

---

### 故事 3: 快速交易 / Quick Trading

**作为**一名追求速度的交易者
**我想要**一键买入看中的 Meme 币
**以便**不错过最佳买入时机

**As** a speed-focused trader
**I want** to buy selected Meme coins with one click
**So that** I don't miss the best entry time

---

### 故事 4: 即时通知 / Instant Alerts

**作为**一名忙碌的交易者
**我想要**在发现高潜力池时收到通知
**以便**即使不在电脑前也能把握机会

**As** a busy trader
**I want** to receive notifications when high-potential pools are found
**So that** I can seize opportunities even when away from the computer

---

## ✅ 验收标准 / Acceptance Criteria

### 核心功能 / Core Features

#### 1. 实时池监控 / Real-time Pool Monitoring

- [ ] **能够订阅 Helius WebSocket，接收新池事件**
  - 监控 Raydium 和 Orca 上的新池
  - 在池创建后 1 秒内接收通知

- [ ] **解析池数据**
  - 池地址 / Pool address
  - 代币地址 / Token address
  - 初始流动性 / Initial liquidity
  - 创建时间 / Creation time

#### 2. 智能分析 / Intelligent Analysis

- [ ] **Rug Pull 检测**
  - 检查流动性是否可迁移 / Check if liquidity is migratable
  - 检查铸造权限 / Check mint authority
  - 检查冻结权限 / Check freeze authority
  - 生成 0-100 的风险评分 / Generate 0-100 risk score

- [ ] **持有人分析**
  - 统计持有人数量 / Count token holders
  - 检测大户持仓 / Detect whale holdings
  - 分析代币分布 / Analyze token distribution

- [ ] **流动性检查**
  - 验证初始流动性金额 / Verify initial liquidity amount
  - 检查流动性锁定 / Check liquidity lock
  - 计算流动性深度 / Calculate liquidity depth

#### 3. 可视化仪表盘 / Visual Dashboard

- [ ] **实时池列表**
  - 显示最新发现的池 / Show latest discovered pools
  - 实时更新数据 / Real-time data updates
  - 颜色编码风险等级 / Color-coded risk levels

- [ ] **池详情卡片**
  - 池基本信息 / Pool basic info
  - Rug Check 评分 / Rug Check score
  - 流动性图表 / Liquidity chart
  - 买入按钮 / Buy button

#### 4. 一键买入 / One-Click Buy

- [ ] **集成 Jupiter API**
  - 获取最优交易路径 / Get optimal trade route
  - 显示预期价格 / Show expected price
  - 设置滑点保护 / Set slippage protection

- [ ] **执行交易**
  - 连接用户钱包 / Connect user wallet
  - 签名并发送交易 / Sign and send transaction
  - 显示交易状态 / Show transaction status

#### 5. Telegram 通知 / Telegram Alerts

- [ ] **推送高潜力池**
  - Rug Score > 80 的池 / Pools with Rug Score > 80
  - 流动性 > $10K 的池 / Pools with liquidity > $10K
  - 包含池链接和分析结果 / Include pool link and analysis

- [ ] **自定义警报**
  - 用户设置风险阈值 / User sets risk threshold
  - 用户设置流动性阈值 / User sets liquidity threshold
  - 仅推送符合条件的池 / Only push matching pools

---

## 🔒 非功能性需求 / Non-Functional Requirements

### 性能要求 / Performance Requirements

| 指标 Metric | 要求 Requirement |
|-----------|----------------|
| 新池检测时间 / Detection Time | < 1 秒 |
| Rug Check 时间 / Rug Check Time | < 3 秒 |
| WebSocket 延迟 / WS Latency | < 500ms |
| 页面加载时间 / Page Load | < 2 秒 |

### 安全要求 / Security Requirements

- 不存储用户私钥 / Do not store user private keys
- 所有交易需用户签名 / All transactions require user signature
- API 密钥通过环境变量管理 / API keys via environment variables
- 使用 HTTPS 和 WSS 协议 / Use HTTPS and WSS protocols

### 可用性要求 / Availability Requirements

- 系统正常运行时间 > 99% / System uptime > 99%
- 数据备份策略 / Data backup strategy
- 错误恢复机制 / Error recovery mechanism

---

## 📊 数据模型 / Data Models

### Pool 池对象

```typescript
interface Pool {
  // 基本信息 / Basic Info
  address: string;           // 池地址
  tokenAddress: string;      // 代币地址
  tokenSymbol: string;       // 代币符号
  tokenName: string;         // 代币名称
  dex: string;              // DEX (raydium/orca)

  // 时间 / Time
  createdAt: number;        // 创建时间戳

  // 流动性 / Liquidity
  initialLiquidity: number;  // 初始流动性 (USD)
  currentLiquidity: number;  // 当前流动性 (USD)
  isLiquidityLocked: boolean; // 流动性是否锁定

  // 分析 / Analysis
  rugScore: number;         // Rug 评分 (0-100)
  holderCount: number;      // 持有人数
  riskLevel: 'high' | 'medium' | 'low'; // 风险等级

  // 社交 / Social
  socialSignal: 'strong' | 'medium' | 'weak'; // 社交信号
}
```

### RugCheckResult 检测结果

```typescript
interface RugCheckResult {
  poolAddress: string;
  tokenAddress: string;

  // 检查项 / Check Items
  isMintAuthorityRevoked: boolean;  // 铸造权限是否撤销
  isFreezeAuthorityRevoked: boolean; // 冻结权限是否撤销
  isLiquidityLocked: boolean;       // 流动性是否锁定

  // 评分 / Score
  rugScore: number;      // 0-100 (100 = 最安全)
  riskLevel: 'high' | 'medium' | 'low';

  // 详情 / Details
  warnings: string[];    // 警告信息
  recommendations: string[]; // 建议
}
```

---

## 🎨 UI/UX 需求 / UI/UX Requirements

### 界面布局 / Layout

```
┌─────────────────────────────────────────────────────────────┐
│  🎯 Meme Sniper Bot                    [设置] [连接钱包]     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  📡 LIVE POOLS          [筛选] [排序]                         │
│  ────────────────────────────────────────────────────        │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 🔥 NEW! DOGE/SOL        Liquidity: $50K    [BUY]    │   │
│  │    Created: 2m ago      Holders: 156               │   │
│  │    Rug Score: 95/100    Social: 🟢 Strong           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 🔥 NEW! PEPE/SOL        Liquidity: $120K   [BUY]    │   │
│  │    Created: 5m ago      Holders: 423               │   │
│  │    Rug Score: 88/100    Social: 🟡 Medium           │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ⚠️ RISKY! SHIB/SOL      Liquidity: $8K     [SKIP]   │   │
│  │    Created: 8m ago      Holders: 12                │   │
│  │    Rug Score: 35/100    Social: 🔴 Weak            │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│  📊 我的持仓                  🔔 警报 (3)                    │
│  ──────────────────           ─────────────                 │
│  DOGE: +45%                   • PEPE 流动性激增!           │
│  PEPE: +12%                   • 检测到新大户               │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### 交互设计 / Interaction Design

1. **卡片点击** → 显示详细分析面板
2. **BUY 按钮** → 打开交易确认弹窗
3. **筛选器** → 实时过滤池列表
4. **警报铃铛** → 显示历史警报列表

---

## 📚 参考资料 / References

- [Solana Web3.js Docs](https://solana.com/docs)
- [Helius WebSocket API](https://www.helius.dev/docs)
- [Jupiter API](https://station.jup.ag/docs)
- [Raydium Docs](https://docs.raydium.io/)

---

**规格版本 / Specification Version**: 1.0
**创建日期 / Created**: 2026-01-21
**最后更新 / Last Updated**: 2026-01-21

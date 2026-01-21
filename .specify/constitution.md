# 项目宪法 / Project Constitution

> 本文件定义 Meme Sniper Bot 项目的治理原则、开发标准和禁止实践
> This file defines the governance principles, development standards, and prohibited practices for Meme Sniper Bot project

---

## 🏗️ 项目愿景 / Project Vision

**愿景 / Vision**: 成为 Solana 生态系统中最可靠、最高效的 Meme 币发现工具

**Vision**: To become the most reliable and efficient Meme coin discovery tool in the Solana ecosystem

**使命 / Mission**: 通过实时监控和智能分析，帮助交易者安全地发现早期投资机会

**Mission**: Help traders safely discover early investment opportunities through real-time monitoring and intelligent analysis

---

## 🎯 核心原则 / Core Principles

### 1. 安全第一 / Security First
- **永远不要在代码中硬编码私钥或敏感信息**
- **Never hardcode private keys or sensitive information in code**
- 使用环境变量管理所有密钥 / Use environment variables for all keys
- 严格执行 Rug Pull 检测 / Strictly enforce Rug Pull detection

### 2. 用户体验至上 / User Experience First
- 界面简洁直观 / Simple and intuitive interface
- 实时数据展示 / Real-time data display
- 清晰的风险提示 / Clear risk warnings

### 3. 代码质量 / Code Quality
- TypeScript 严格模式 / TypeScript strict mode
- 单元测试覆盖率 > 70% / Unit test coverage > 70%
- 代码审查必须通过 / Code review must pass

### 4. 性能优先 / Performance First
- WebSocket 实时连接 / WebSocket real-time connection
- 低延迟数据处理 / Low latency data processing
- 高效缓存策略 / Efficient caching strategy

---

## 🚫 禁止实践 / Prohibited Practices

### 永远不要做 / Never Do:

| ❌ 禁止行为 / Prohibited | ✅ 正确做法 / Correct Practice |
|------------------------|------------------------------|
| 硬编码私钥 | 使用 `.env` 文件和环境变量 |
| 提交 `.env` 到 Git | `.env` 已在 `.gitignore` 中 |
| 跳过 Rug Check | 必须通过所有安全检查 |
| 忽略错误处理 | 所有 API 调用都需要错误处理 |
| 使用 `any` 类型 | 使用明确的类型定义 |
| 直接在 main 分支提交 | 使用 feature 分支和 PR |

### 具体禁令 / Specific Prohibitions

1. **密钥安全 / Key Security**
   ```typescript
   // ❌ 禁止 / Forbidden
   const privateKey = "base58_encoded_key_here";

   // ✅ 正确 / Correct
   const privateKey = process.env.PRIVATE_KEY;
   ```

2. **错误处理 / Error Handling**
   ```typescript
   // ❌ 禁止 / Forbidden
   const pool = await fetchPoolData(poolAddress);

   // ✅ 正确 / Correct
   try {
     const pool = await fetchPoolData(poolAddress);
   } catch (error) {
     logger.error("Failed to fetch pool", error);
     throw new AppError("Pool fetch failed", error);
   }
   ```

3. **类型安全 / Type Safety**
   ```typescript
   // ❌ 禁止 / Forbidden
   function processData(data: any) { ... }

   // ✅ 正确 / Correct
   interface PoolData {
     address: string;
     liquidity: number;
     tokenMint: string;
   }
   function processData(data: PoolData) { ... }
   ```

---

## 📋 技术标准 / Technical Standards

### 编码规范 / Coding Standards

| 规范 Category | 标准 Standard |
|--------------|--------------|
| **语言 / Language** | TypeScript 5.x |
| **风格 / Style** | ESLint + Prettier |
| **提交 / Commits** | Conventional Commits |
| **分支 / Branching** | Git Flow |

### 项目结构 / Project Structure

```
src/
├── backend/           # 后端服务 (Node.js + Express)
│   ├── server.js      # Express 服务器入口
│   ├── websocket.js   # WebSocket 连接管理
│   └── rugcheck.js    # Rug 检测算法
├── frontend/          # 前端界面 (React + Vite)
│   ├── App.jsx        # 主应用组件
│   └── components/    # UI 组件
├── bot/               # Telegram 机器人
└── utils/             # 工具函数
```

### API 设计 / API Design

- RESTful 风格 / RESTful style
- 统一响应格式 / Unified response format
- API 版本控制 / API versioning

---

## 🎨 UI/UX 标准 / UI/UX Standards

### 设计原则 / Design Principles

1. **清晰 / Clarity**: 信息层次分明
2. **简洁 / Simplicity**: 避免信息过载
3. **响应 / Responsive**: 支持各种屏幕尺寸

### 色彩规范 / Color Guidelines

| 用途 Use | 颜色 Color | 含义 Meaning |
|---------|-----------|-------------|
| 高风险 High Risk | 🔴 红色 | Rug Score < 50 |
| 中风险 Medium Risk | 🟡 黄色 | Rug Score 50-75 |
| 低风险 Low Risk | 🟢 绿色 | Rug Score > 75 |
| 新发现 New Discovery | 🔥 橙色 | 新发现的池 |

---

## 🧪 测试标准 / Testing Standards

| 测试类型 Type | 要求 Requirement |
|--------------|----------------|
| **单元测试 Unit Tests** | 覆盖率 > 70% |
| **集成测试 Integration Tests** | 所有 API 端点 |
| **E2E 测试 E2E Tests** | 核心用户流程 |
| **性能测试 Performance Tests** | WebSocket 响应 < 1s |

---

## 📝 文档标准 / Documentation Standards

每个功能必须包含：

Each feature must include:

1. **README** - 功能概述和快速开始 / Feature overview and quick start
2. **API Docs** - API 端点文档 / API endpoint documentation
3. **Comments** - 关键代码注释 / Key code comments
4. **Changelog** - 变更日志 / Change log

---

## 🔒 安全要求 / Security Requirements

### 必须实现的安全功能 / Mandatory Security Features

- [x] Rug Pull 检测算法 / Rug Pull detection algorithm
- [x] 流动性锁定检查 / Liquidity lock check
- [x] 权限撤销验证 / Authority revoke verification
- [x] 钱包连接安全验证 / Wallet connection security

### 隐私保护 / Privacy Protection

- 不收集用户钱包数据 / Do not collect user wallet data
- 本地数据存储优先 / Prefer local data storage
- 透明的数据使用政策 / Transparent data usage policy

---

## 🎯 成功指标 / Success Metrics

### 技术指标 / Technical Metrics

| 指标 Metric | 目标 Target |
|-----------|-----------|
| WebSocket 延迟 Latency | < 500ms |
| 新池检测时间 Detection Time | < 1s |
| Rug Check 准确率 Accuracy | > 95% |
| 系统可用性 Availability | > 99% |

### 用户指标 / User Metrics

- 日活用户 DAU > 100
- 平均会话时长 > 10 分钟
- 用户留存率 > 60% (7天)

---

## 🔄 宪法修订 / Constitution Amendments

本宪法可以通过团队讨论进行修订，但需要三分之二以上成员同意。

This constitution may be amended through team discussion, requiring approval from two-thirds of members.

**修订历史 / Revision History**:
- 2026-01-21: 初始版本 / Initial version

---

*本宪法是项目的基石，所有开发决策都应遵循这些原则*
*This constitution is the foundation of the project; all development decisions should follow these principles*

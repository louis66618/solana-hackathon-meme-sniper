# .specify 目录说明 / .specify Directory Guide

> 这是 Spec Kit 的核心目录，存放所有的规格、计划和任务文件
> This is the core directory of Spec Kit, storing all specifications, plans, and task files

---

## 📁 目录结构 / Directory Structure

```
.specify/
├── constitution.md      # 📜 项目宪法 (定义原则和规则)
├── specifications/      # 📝 功能规格文件 (描述 WHAT)
├── plans/              # 📋 技术方案文件 (描述 HOW)
├── tasks/              # ✅ 任务清单文件 (可执行任务)
└── README.md           # 📖 本说明文件
```

---

## 🔄 Spec Kit 工作流 / Spec Kit Workflow

```
┌─────────────────────────────────────────────────────────────┐
│                    完整开发流程 / Full Workflow              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1️⃣ CONSTITUTION (项目宪法)                                  │
│     ↓ 定义项目原则、禁止实践、技术标准                         │
│     constitution.md (一次性设置)                              │
│                                                              │
│  2️⃣ SPECIFY (功能规格)                                       │
│     ↓ 描述要构建什么功能 (WHAT & WHY)                         │
│     specifications/{feature-name}.md                         │
│                                                              │
│  3️⃣ PLAN (技术方案)                                          │
│     ↓ 制定如何实现的技术方案 (HOW)                            │
│     plans/{feature-name}-plan.md                             │
│                                                              │
│  4️⃣ TASKS (任务清单)                                         │
│     ↓ 分解为可执行的任务                                     │
│     tasks/{feature-name}-tasks.md                            │
│                                                              │
│  5️⃣ IMPLEMENT (实施)                                        │
│     ↓ 执行任务，编写代码                                     │
│     写代码 + 测试                                            │
│                                                              │
│  6️⃣ REVIEW (审查)                                           │
│     ↓ 代码审查和质量检查                                     │
│     PR + Code Review                                         │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📝 如何使用 / How to Use

### 在 Claude Code 中使用 / Using with Claude Code

你可以说以下命令来启动 Spec Kit 工作流：

You can say the following commands to start the Spec Kit workflow:

```
你: 使用 Spec Kit 为 Meme Sniper Bot 创建一个新功能规格
```

Claude 会引导你完成整个流程：

Claude will guide you through the entire process:

1. **创建规格文件** / Create specification file
2. **生成技术方案** / Generate technical plan
3. **分解任务清单** / Break down into tasks
4. **开始实施** / Start implementation

---

## 📄 文件模板 / File Templates

### Specification 模板 / 规格模板

```markdown
# [Feature Name] Specification

## 功能概述 / Overview
[简要描述这个功能的用途]

## 用户故事 / User Stories
- 作为 [角色]，我想要 [功能]，以便 [目的]
- As a [role], I want [feature], so that [purpose]

## 验收标准 / Acceptance Criteria
- [ ] 标准 1 / Criterion 1
- [ ] 标准 2 / Criterion 2

## 非功能性需求 / Non-Functional Requirements
- 性能: [具体要求]
- 安全: [具体要求]
```

### Plan 模板 / 方案模板

```markdown
# [Feature Name] Implementation Plan

## 技术栈 / Tech Stack
- Frontend:
- Backend:
- Database:

## 架构设计 / Architecture
[架构图或描述]

## 实施步骤 / Implementation Steps
1. [步骤 1]
2. [步骤 2]
```

### Tasks 模板 / 任务模板

```markdown
# [Feature Name] Tasks

## Phase 1: 基础设置
- [ ] 任务 1
- [ ] 任务 2

## Phase 2: 核心功能
- [ ] 任务 3
- [ ] 任务 4
```

---

## 🎯 快速开始 / Quick Start

### 创建新功能 / Create New Feature

```
你: 为 Meme Sniper Bot 添加"一键买入"功能，使用 Spec Kit 流程
```

### 修改现有功能 / Modify Existing Feature

```
你: 更新 Rug Check 算法规格，添加新的检测项
```

---

## 📚 更多资源 / More Resources

- [Spec Kit GitHub](https://github.com/github/spec-kit)
- [Claude Code Docs](https://claude.ai/code)
- 项目宪法: `constitution.md`

---

*Happy Spec-Driven Development! / 祝规格驱动开发愉快！*

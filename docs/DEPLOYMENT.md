# Meme Sniper Bot - Deployment Guide
# 部署指南

> Complete guide for deploying Meme Sniper Bot to production
> Meme Sniper Bot 生产部署完整指南

---

## 📋 Table of Contents / 目录

1. [Prerequisites / 前置要求](#prerequisites)
2. [Environment Setup / 环境配置](#environment-setup)
3. [Deployment Options / 部署选项](#deployment-options)
4. [Running in Production / 生产环境运行](#running-in-production)
5. [Monitoring / 监控](#monitoring)
6. [Troubleshooting / 故障排除](#troubleshooting)

---

## Prerequisites / 前置要求

### System Requirements / 系统要求

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **RAM**: >= 512MB
- **Disk**: >= 1GB

### Required API Keys / 必需的 API 密钥

| Service | Purpose | How to Get |
|---------|---------|------------|
| **Helius API** | WebSocket monitoring for new pools | https://www.helius.dev/ |
| **Telegram Bot Token** | Sending notifications to users | @BotFather on Telegram |
| **Solana RPC** | Blockchain queries (optional, uses default) | https://solana.com/rpc |

---

## Environment Setup / 环境配置

### 1. Clone the Repository / 克隆仓库

```bash
git clone <your-repo-url>
cd solana-hackathon-meme-sniper
```

### 2. Install Dependencies / 安装依赖

```bash
npm install
```

### 3. Configure Environment Variables / 配置环境变量

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
# Server Configuration / 服务器配置
PORT=3001
NODE_ENV=production

# Helius API / Helius API
HELIUS_API_KEY=your_helius_api_key_here

# Telegram Bot / Telegram 机器人
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here

# Solana RPC (Optional / 可选)
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
```

### 4. Get API Keys / 获取 API 密钥

#### Helius API Key

1. Go to https://www.helius.dev/
2. Sign up for a free account
3. Create a new project
4. Copy your API key
5. Paste it in `.env` as `HELIUS_API_KEY`

#### Telegram Bot Token

1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Follow the instructions to create your bot
4. Copy the bot token
5. Paste it in `.env` as `TELEGRAM_BOT_TOKEN`

---

## Deployment Options / 部署选项

### Option 1: Quick Start (Local/VPS) / 快速启动（本地/VPS）

```bash
# Start all services (Backend + Frontend + Bot)
# 启动所有服务（后端 + 前端 + 机器人）
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **WebSocket**: ws://localhost:3001

### Option 2: Deploy to Railway / 部署到 Railway

1. **Install Railway CLI**:
```bash
npm install -g @railway/cli
```

2. **Login to Railway**:
```bash
railway login
```

3. **Initialize and Deploy**:
```bash
railway init
railway up
```

4. **Set Environment Variables**:
```bash
railway variables set HELIUS_API_KEY=your_key
railway variables set TELEGRAM_BOT_TOKEN=your_token
```

### Option 3: Deploy to Render / 部署到 Render

#### Backend (Web Service)

1. Create a new **Web Service** on Render
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm run dev:backend`
   - **Environment Variables**: Add all from `.env`

#### Frontend (Static Site)

1. Create a new **Static Site** on Render
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
   - **Environment Variables**:
     - `VITE_API_URL=https://your-backend-url.onrender.com`

### Option 4: Deploy to VPS (DigitalOcean, Linode, etc.) / 部署到 VPS

1. **Connect to your VPS**:
```bash
ssh user@your-vps-ip
```

2. **Install Node.js**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Clone and Setup**:
```bash
git clone <your-repo-url>
cd solana-hackathon-meme-sniper
npm install
cp .env.example .env
nano .env  # Edit with your keys
```

4. **Install PM2 for Process Management**:
```bash
npm install -g pm2
```

5. **Start with PM2**:
```bash
pm2 start npm --name "meme-sniper" -- run dev
pm2 save
pm2 startup
```

---

## Running in Production / 生产环境运行

### Start All Services / 启动所有服务

```bash
npm run dev
```

### Start Backend Only / 仅启动后端

```bash
npm run dev:backend
```

### Start Bot Only / 仅启动机器人

```bash
npm run bot
```

### Using PM2 (Recommended for VPS) / 使用 PM2（VPS 推荐）

```bash
# Start / 启动
pm2 start ecosystem.config.js

# View logs / 查看日志
pm2 logs meme-sniper

# Monitor / 监控
pm2 monit

# Restart / 重启
pm2 restart meme-sniper

# Stop / 停止
pm2 stop meme-sniper
```

---

## Monitoring / 监控

### Health Check Endpoint / 健康检查端点

```bash
curl https://your-domain.com/health
```

Response:
```json
{
  "status": "ok",
  "message": "Meme Sniper Bot is running",
  "timestamp": "2026-01-21T00:00:00.000Z",
  "pools": 42
}
```

### Check Telegram Bot / 检查 Telegram 机器人

1. Open your bot in Telegram
2. Send `/status`
3. Verify you receive a status message

---

## Troubleshooting / 故障排除

### Issue: "HELIUS_API_KEY not set"

**Solution / 解决方案**:
- Make sure `.env` file exists
- Check that `HELIUS_API_KEY` is set in `.env`
- Restart the application

### Issue: "Telegram Bot not responding"

**Solution / 解决方案**:
- Verify `TELEGRAM_BOT_TOKEN` is correct
- Send `/start` to your bot in Telegram
- Check logs for errors: `pm2 logs`

### Issue: "WebSocket connection fails"

**Solution / 解决方案**:
- Check if backend is running on port 3001
- Verify firewall allows WebSocket connections
- Check CORS settings in backend

### Issue: "High memory usage"

**Solution / 解决方案**:
- Pool manager automatically keeps only 100 pools
- Restart the application periodically
- Consider adding Redis for production use

---

## Security Best Practices / 安全最佳实践

1. **Never commit `.env` file** / 永远不要提交 `.env` 文件
2. **Use strong, unique API keys** / 使用强且唯一的 API 密钥
3. **Enable HTTPS in production** / 生产环境启用 HTTPS
4. **Rotate API keys regularly** / 定期轮换 API 密钥
5. **Monitor logs for suspicious activity** / 监控日志中的可疑活动

---

## Updating the Application / 更新应用

```bash
# Pull latest code / 拉取最新代码
git pull origin main

# Install new dependencies / 安装新依赖
npm install

# Restart the application / 重启应用
pm2 restart meme-sniper
```

---

## Support / 支持

For issues and questions:
- GitHub Issues: <your-repo-url>/issues
- Documentation: `README.md`

---

**Last Updated / 最后更新**: 2026-01-21
**Version / 版本**: 1.0.0

/**
 * Meme Sniper Bot - Telegram Bot Command Handlers
 * Telegram 机器人命令处理器
 *
 * Handles all bot commands and user interactions
 * 处理所有机器人命令和用户交互
 */

import { BOT_INFO } from './index.js';

// Command descriptions / 命令描述
const COMMANDS = {
  start: 'Start using the bot / 开始使用机器人',
  status: 'Check bot status and statistics / 查看机器人状态和统计',
  alert: 'Configure alert settings / 配置警报设置',
  subscribe: 'Subscribe to high-score pool notifications / 订阅高分池通知',
  unsubscribe: 'Unsubscribe from notifications / 取消订阅通知',
  settings: 'View your current settings / 查看当前设置',
  help: 'Show all available commands / 显示所有可用命令',
};

/**
 * Register all command handlers
 * 注册所有命令处理器
 */
export function registerHandlers(bot, subscriptions) {
  // /start - Initialize user / 初始化用户
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const userName = msg.from.first_name || msg.from.username || 'Trader';

    // Initialize user settings / 初始化用户设置
    if (!subscriptions.has(chatId)) {
      subscriptions.set(chatId, {
        chatId,
        userName,
        enabled: false,
        minScore: 70,
        minLiquidity: 1000,
        notifiedCount: 0,
        joinedAt: new Date().toISOString(),
      });
    }

    const settings = subscriptions.get(chatId);

    bot.sendMessage(chatId, `
🎯 <b>Welcome to Meme Sniper Bot!</b>
🎯 <b>欢迎使用 Meme Sniper Bot！</b>

Hi ${userName}! 👋
I'll help you discover high-potential Solana meme coins early.

你好 ${userName}！👋
我会帮你早期发现高潜力的 Solana meme 币。

<b>Current Status / 当前状态:</b>
${settings.enabled ? '✅ Subscribed / 已订阅' : '❌ Not subscribed / 未订阅'}
Minimum Score / 最低分数: ${settings.minScore}
Minimum Liquidity / 最低流动性: ${settings.minLiquidity} SOL

<b>Commands / 命令:</b>
/alert - Configure your alerts / 配置警报
/subscribe - Enable notifications / 启用通知
/settings - View settings / 查看设置
/help - Show all commands / 显示所有命令
    `, { parse_mode: 'HTML' });
  });

  // /status - Show bot status / 显示机器人状态
  bot.onText(/\/status/, async (msg) => {
    const chatId = msg.chat.id;

    // Check if user is initialized / 检查用户是否已初始化
    if (!subscriptions.has(chatId)) {
      bot.sendMessage(chatId, '❌ Please use /start first / 请先使用 /start');
      return;
    }

    const settings = subscriptions.get(chatId);
    const totalUsers = subscriptions.size;
    const activeUsers = Array.from(subscriptions.values()).filter(u => u.enabled).length;

    bot.sendMessage(chatId, `
📊 <b>Bot Status / 机器人状态</b>

<b>Bot Info / 机器人信息:</b>
Version / 版本: ${BOT_INFO.version}
Total Users / 总用户数: ${totalUsers}
Active Subscribers / 活跃订阅者: ${activeUsers}

<b>Your Settings / 你的设置:</b>
Status / 状态: ${settings.enabled ? '✅ Active / 活跃' : '❌ Inactive / 未激活'}
Minimum Score / 最低分数: ${settings.minScore}
Minimum Liquidity / 最低流动性: ${settings.minLiquidity} SOL
Pools Notified / 通知的池: ${settings.notifiedCount}
Member Since / 加入时间: ${new Date(settings.joinedAt).toLocaleDateString()}
    `, { parse_mode: 'HTML' });
  });

  // /alert - Configure alert settings / 配置警报设置
  bot.onText(/\/alert/, (msg) => {
    const chatId = msg.chat.id;

    if (!subscriptions.has(chatId)) {
      bot.sendMessage(chatId, '❌ Please use /start first / 请先使用 /start');
      return;
    }

    const settings = subscriptions.get(chatId);

    bot.sendMessage(chatId, `
⚙️ <b>Alert Configuration / 警报配置</b>

<b>Current Settings / 当前设置:</b>
• Minimum Risk Score / 最低风险分数: <b>${settings.minScore}</b> (0-100)
• Minimum Liquidity / 最低流动性: <b>${settings.minLiquidity}</b> SOL

<b>To change settings / 修改设置:</b>
/alert score [70] - Set minimum score / 设置最低分数
/alert liquidity [1000] - Set minimum liquidity / 设置最低流动性

<b>Examples / 示例:</b>
/alert score 80
/alert liquidity 500
    `, { parse_mode: 'HTML' });
  });

  // Handle alert parameter changes / 处理警报参数更改
  bot.onText(/\/alert (\w+)\s*(\d*)/, (msg, match) => {
    const chatId = msg.chat.id;

    if (!subscriptions.has(chatId)) {
      bot.sendMessage(chatId, '❌ Please use /start first / 请先使用 /start');
      return;
    }

    const settings = subscriptions.get(chatId);
    const parameter = match[1].toLowerCase();
    const value = match[2] ? parseInt(match[2]) : null;

    if (parameter === 'score') {
      if (value === null || value < 0 || value > 100) {
        bot.sendMessage(chatId, '❌ Invalid score. Use: /alert score [0-100]');
        return;
      }
      settings.minScore = value;
      bot.sendMessage(chatId, `✅ Minimum score set to ${value} / 最低分数设置为 ${value}`);
    } else if (parameter === 'liquidity') {
      if (value === null || value < 0) {
        bot.sendMessage(chatId, '❌ Invalid liquidity. Use: /alert liquidity [amount]');
        return;
      }
      settings.minLiquidity = value;
      bot.sendMessage(chatId, `✅ Minimum liquidity set to ${value} SOL / 最低流动性设置为 ${value} SOL`);
    } else {
      bot.sendMessage(chatId, '❌ Unknown parameter. Use: score or liquidity');
    }

    subscriptions.set(chatId, settings);
  });

  // /subscribe - Subscribe to notifications / 订阅通知
  bot.onText(/\/subscribe/, (msg) => {
    const chatId = msg.chat.id;

    if (!subscriptions.has(chatId)) {
      bot.sendMessage(chatId, '❌ Please use /start first / 请先使用 /start');
      return;
    }

    const settings = subscriptions.get(chatId);
    settings.enabled = true;
    subscriptions.set(chatId, settings);

    bot.sendMessage(chatId, `
✅ <b>Notifications Enabled!</b>
✅ <b>通知已启用！</b>

You will now receive alerts for pools with:
你现在将收到以下池的警报：
• Score ≥ ${settings.minScore}
• Liquidity ≥ ${settings.minLiquidity} SOL

/unsubscribe - Disable notifications / 禁用通知
    `, { parse_mode: 'HTML' });
  });

  // /unsubscribe - Unsubscribe from notifications / 取消订阅通知
  bot.onText(/\/unsubscribe/, (msg) => {
    const chatId = msg.chat.id;

    if (!subscriptions.has(chatId)) {
      bot.sendMessage(chatId, '❌ Please use /start first / 请先使用 /start');
      return;
    }

    const settings = subscriptions.get(chatId);
    settings.enabled = false;
    subscriptions.set(chatId, settings);

    bot.sendMessage(chatId, `
❌ <b>Notifications Disabled</b>
❌ <b>通知已禁用</b>

You won't receive pool alerts anymore.
你将不再收到池警报。

/subscribe - Enable notifications again / 再次启用通知
    `, { parse_mode: 'HTML' });
  });

  // /settings - View current settings / 查看当前设置
  bot.onText(/\/settings/, (msg) => {
    const chatId = msg.chat.id;

    if (!subscriptions.has(chatId)) {
      bot.sendMessage(chatId, '❌ Please use /start first / 请先使用 /start');
      return;
    }

    const settings = subscriptions.get(chatId);

    bot.sendMessage(chatId, `
⚙️ <b>Your Settings / 你的设置</b>

<b>Notifications / 通知:</b>
Status / 状态: ${settings.enabled ? '✅ Enabled / 已启用' : '❌ Disabled / 已禁用'}

<b>Filters / 过滤条件:</b>
Minimum Score / 最低分数: ${settings.minScore}/100
Minimum Liquidity / 最低流动性: ${settings.minLiquidity} SOL

<b>Statistics / 统计:</b>
Pools Notified / 通知的池: ${settings.notifiedCount}
Member Since / 加入时间: ${new Date(settings.joinedAt).toLocaleString()}

/alert - Change settings / 更改设置
    `, { parse_mode: 'HTML' });
  });

  // /help - Show help message / 显示帮助信息
  bot.onText(/\/help/, (msg) => {
    bot.sendMessage(chatId, `
📚 <b>Meme Sniper Bot - Help / 帮助</b>

<b>Available Commands / 可用命令:</b>

/start - Start using the bot / 开始使用机器人
/status - Check bot status / 查看机器人状态
/alert - Configure alerts / 配置警报
/subscribe - Enable notifications / 启用通知
/unsubscribe - Disable notifications / 禁用通知
/settings - View your settings / 查看设置
/help - Show this message / 显示此信息

<b>About / 关于:</b>
This bot monitors new Solana meme coin pools and alerts you to high-quality opportunities.
此机器人监控新的 Solana meme 币池，并向你警报高质量的机会。

Version / 版本: ${BOT_INFO.version}
    `, { parse_mode: 'HTML' });
  });

  // Handle unknown commands / 处理未知命令
  bot.on('message', (msg) => {
    if (msg.text?.startsWith('/')) {
      const chatId = msg.chat.id;
      bot.sendMessage(chatId, `❓ Unknown command / 未知命令\n\nUse /help to see available commands / 使用 /help 查看可用命令`);
    }
  });
}

export { COMMANDS };

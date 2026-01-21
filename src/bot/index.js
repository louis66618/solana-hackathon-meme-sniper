/**
 * Meme Sniper Bot - Telegram Bot Entry Point
 * Telegram 机器人入口点
 *
 * Main bot initialization and startup
 * 机器人初始化和启动
 */

import TelegramBot from 'node-telegram-bot-api';
import dotenv from 'dotenv';
import { registerHandlers } from './handlers.js';
import { getNotifier } from './notifier.js';

// Load environment variables / 加载环境变量
dotenv.config();

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;

// Store for user subscriptions / 存储用户订阅
const subscriptions = new Map();

// Create bot instance / 创建机器人实例
const bot = new TelegramBot(TOKEN, { polling: true });

// Bot info / 机器人信息
const BOT_INFO = {
  name: 'Meme Sniper Bot',
  version: '1.0.0',
  description: 'Real-time Solana meme coin discovery',
};

/**
 * Start the Telegram bot
 * 启动 Telegram 机器人
 */
function startBot() {
  if (!TOKEN) {
    console.error('❌ TELEGRAM_BOT_TOKEN not set in environment variables');
    console.error('❌ 环境变量中未设置 TELEGRAM_BOT_TOKEN');
    process.exit(1);
  }

  console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   🤖 Meme Sniper Bot - Telegram Bot                     ║
║                                                          ║
║   Version: ${BOT_INFO.version}                                   ║
║   Description: ${BOT_INFO.description}        ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
  `);

  console.log('🚀 Starting Telegram bot... / 启动 Telegram 机器人...');

  // Register command handlers / 注册命令处理器
  registerHandlers(bot, subscriptions);

  // Register error handler / 注册错误处理器
  bot.on('polling_error', (error) => {
    console.error('❌ Telegram polling error / Telegram 轮询错误:', error.code, error.message);
  });

  // Make bot and subscriptions available globally / 使机器人和订阅全局可用
  global.telegramBot = bot;
  global.botSubscriptions = subscriptions;

  console.log('✅ Telegram bot started successfully! / Telegram 机器人启动成功！');
  console.log('📡 Bot is listening for commands... / 机器人正在监听命令...');
}

/**
 * Get bot instance
 * 获取机器人实例
 */
function getBot() {
  return global.telegramBot;
}

/**
 * Get subscriptions
 * 获取订阅列表
 */
function getSubscriptions() {
  return global.botSubscriptions;
}

// Start bot if this file is run directly
// 如果直接运行此文件，则启动机器人
if (import.meta.url === `file://${process.argv[1]}`) {
  startBot();
}

export { startBot, getBot, getSubscriptions, BOT_INFO };

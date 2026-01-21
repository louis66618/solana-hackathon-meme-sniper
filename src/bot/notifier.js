/**
 * Meme Sniper Bot - Telegram Notification Service
 * Telegram 通知服务
 *
 * Handles sending pool alerts to subscribed users
 * 处理向订阅用户发送池警报
 */

import { getBot, getSubscriptions } from './index.js';

/**
 * Notifier class for managing Telegram notifications
 * 管理 Telegram 通知的类
 */
class Notifier {
  constructor() {
    this.retryAttempts = 3;
    this.retryDelay = 1000; // ms
  }

  /**
   * Get bot instance / 获取机器人实例
   */
  getBot() {
    return getBot();
  }

  /**
   * Get subscriptions / 获取订阅
   */
  getSubscriptions() {
    return getSubscriptions();
  }

  /**
   * Format pool message for Telegram
   * 格式化池消息用于 Telegram
   */
  formatPoolMessage(pool) {
    const emoji = this.getEmojiForScore(pool.rugScore);
    const riskText = this.getRiskText(pool.rugScore);

    // Format external links / 格式化外部链接
    const links = this.formatLinks(pool);

    return `
${emoji} <b>New High-Score Pool Discovered!</b>
${emoji} <b>发现新高分池！</b>

<b>🪙 Token / 代币:</b> ${pool.tokenSymbol || 'UNKNOWN'}/SOL
<b>📊 Risk Score / 风险分数:</b> ${pool.rugScore || 0}/100 - ${riskText}
<b>💧 Liquidity / 流动性:</b> ${this.formatNumber(pool.liquidity)} SOL
<b>👥 Holders / 持有人:</b> ${pool.holders || 'N/A'}

${pool.warnings && pool.warnings.length > 0 ? `<b>⚠️ Warnings / 警告:</b>\n${pool.warnings.slice(0, 2).map(w => `• ${w}`).join('\n')}\n` : ''}

${links}

<i>${new Date(pool.createdAt || Date.now()).toLocaleString()}</i>
    `;
  }

  /**
   * Get emoji based on risk score
   * 根据风险分数获取表情符号
   */
  getEmojiForScore(score) {
    if (score >= 80) return '🟢';
    if (score >= 60) return '🟡';
    if (score >= 40) return '🟠';
    return '🔴';
  }

  /**
   * Get risk level text / 获取风险等级文本
   */
  getRiskText(score) {
    if (score >= 80) return 'LOW RISK / 低风险';
    if (score >= 60) return 'MEDIUM RISK / 中风险';
    if (score >= 40) return 'HIGH RISK / 高风险';
    return 'VERY HIGH RISK / 极高风险';
  }

  /**
   * Format numbers / 格式化数字
   */
  formatNumber(num) {
    if (!num) return 'N/A';
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toFixed(2);
  }

  /**
   * Format pool links / 格式化池链接
   */
  formatLinks(pool) {
    const poolAddress = pool.address || '';
    const tokenAddress = pool.tokenAddress || '';

    return `
<b>🔗 Links / 链接:</b>
<a href="https://solscan.io/account/${poolAddress}">Solscan</a> |
<a href="https://photon-sol.tinyastro.io/en/lp/${poolAddress}">Photon</a> |
<a href="https://rugcheck.xyz/tokens/${tokenAddress}">RugCheck</a>
    `;
  }

  /**
   * Send pool alert to a specific user
   * 向特定用户发送池警报
   */
  async sendToUser(chatId, pool) {
    const bot = this.getBot();
    if (!bot) {
      console.error('Bot not initialized / 机器人未初始化');
      return false;
    }

    try {
      const message = this.formatPoolMessage(pool);

      await bot.sendMessage(chatId, message, {
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      });

      return true;
    } catch (error) {
      console.error(`Failed to send to user ${chatId} / 发送给用户 ${chatId} 失败:`, error.message);

      // Handle blocked users / 处理已阻止的用户
      if (error.response?.error_code === 403) {
        const subscriptions = this.getSubscriptions();
        const settings = subscriptions.get(chatId);
        if (settings) {
          settings.enabled = false;
          subscriptions.set(chatId, settings);
          console.log(`User ${chatId} blocked the bot, disabled notifications / 用户 ${chatId} 阻止了机器人，已禁用通知`);
        }
      }

      return false;
    }
  }

  /**
   * Send pool alert to all eligible subscribers
   * 向所有符合条件的订阅者发送池警报
   */
  async sendPoolAlert(pool) {
    const subscriptions = this.getSubscriptions();
    if (!subscriptions || subscriptions.size === 0) {
      console.log('No subscribers to notify / 没有订阅者需要通知');
      return {
        success: true,
        notified: 0,
        failed: 0,
      };
    }

    const score = pool.rugScore || 0;
    const liquidity = pool.liquidity || 0;

    let notifiedCount = 0;
    let failedCount = 0;

    // Find eligible subscribers / 查找符合条件的订阅者
    const eligibleUsers = Array.from(subscriptions.values()).filter(user => {
      return user.enabled &&
             score >= user.minScore &&
             liquidity >= user.minLiquidity;
    });

    console.log(`Sending alert for ${pool.tokenSymbol} (Score: ${score}, Liquidity: ${liquidity}) to ${eligibleUsers.length} subscribers`);
    console.log(`向 ${eligibleUsers.length} 个订阅者发送 ${pool.tokenSymbol} (分数: ${score}, 流动性: ${liquidity}) 的警报`);

    // Send to each eligible user / 向每个符合条件的用户发送
    for (const user of eligibleUsers) {
      const success = await this.sendToUser(user.chatId, pool);

      if (success) {
        notifiedCount++;
        user.notifiedCount = (user.notifiedCount || 0) + 1;
        subscriptions.set(user.chatId, user);
      } else {
        failedCount++;
      }

      // Small delay between messages to avoid rate limiting
      // 消息之间的小延迟以避免速率限制
      await this.delay(100);
    }

    console.log(`Alert sent: ${notifiedCount} notified, ${failedCount} failed / 警报已发送: ${notifiedCount} 个成功, ${failedCount} 个失败`);

    return {
      success: true,
      notified: notifiedCount,
      failed: failedCount,
      total: eligibleUsers.length,
    };
  }

  /**
   * Send a custom message to all active subscribers
   * 向所有活跃订阅者发送自定义消息
   */
  async broadcastMessage(message) {
    const subscriptions = this.getSubscriptions();
    if (!subscriptions) return { success: false, notified: 0 };

    const activeUsers = Array.from(subscriptions.values()).filter(u => u.enabled);
    let notifiedCount = 0;

    for (const user of activeUsers) {
      try {
        const bot = this.getBot();
        await bot.sendMessage(user.chatId, message, { parse_mode: 'HTML' });
        notifiedCount++;
        await this.delay(100);
      } catch (error) {
        console.error(`Failed to broadcast to ${user.chatId}:`, error.message);
      }
    }

    return {
      success: true,
      notified: notifiedCount,
      total: activeUsers.length,
    };
  }

  /**
   * Get subscriber statistics / 获取订阅者统计
   */
  getStats() {
    const subscriptions = this.getSubscriptions();
    if (!subscriptions) return null;

    const users = Array.from(subscriptions.values());
    const activeUsers = users.filter(u => u.enabled);

    return {
      totalUsers: users.length,
      activeUsers: activeUsers.length,
      totalNotified: users.reduce((sum, u) => sum + (u.notifiedCount || 0), 0),
    };
  }

  /**
   * Delay helper / 延迟辅助函数
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Singleton instance / 单例实例
let notifierInstance = null;

/**
 * Get notifier instance
 * 获取通知器实例
 */
export function getNotifier() {
  if (!notifierInstance) {
    notifierInstance = new Notifier();
  }
  return notifierInstance;
}

export { Notifier };

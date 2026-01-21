/**
 * PM2 Ecosystem Configuration
 * PM2 生态系统配置文件
 *
 * Use this file to manage your application with PM2
 * 使用此文件通过 PM2 管理应用程序
 */

module.exports = {
  apps: [
    {
      name: 'meme-sniper-backend',
      script: 'src/backend/index.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
      error_file: './logs/backend-error.log',
      out_file: './logs/backend-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true,
    },
    {
      name: 'meme-sniper-bot',
      script: 'src/bot/index.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'production',
      },
      error_file: './logs/bot-error.log',
      out_file: './logs/bot-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true,
    },
  ],
};

/**
 * Meme Sniper Bot - Main App Component
 * 主应用组件
 *
 * Main application component with layout and routing
 * 主应用组件，包含布局和路由
 */

import { useState } from 'react';
import useWebSocket from './hooks/useWebSocket';
import useWallet from './hooks/useWallet';
import PoolList from './components/PoolList';
import BuyModal from './components/BuyModal';

function App() {
  const { connected, pools, error, reconnect } = useWebSocket();
  const wallet = useWallet();

  // Buy modal state / 买入模态框状态
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [selectedPool, setSelectedPool] = useState(null);

  // Handle buy button click / 处理买入按钮点击
  const handleBuyClick = (pool) => {
    setSelectedPool(pool);
    setBuyModalOpen(true);
  };

  // Close buy modal / 关闭买入模态框
  const handleCloseBuyModal = () => {
    setBuyModalOpen(false);
    setSelectedPool(null);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* 顶部导航栏 / Top Navigation Bar */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎯</span>
            <div>
              <h1 className="text-xl font-bold">Meme Sniper Bot</h1>
              <p className="text-xs text-gray-400">Solana Alpha Hunter Tool / Solana Alpha 挖掘工具</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* 连接状态指示器 / Connection Status Indicator */}
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
              connected ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'
            }`}>
              <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></span>
              <span>{connected ? 'Live / 实时' : 'Disconnected / 断开'}</span>
            </div>

            {/* Pool Count / 池数量 */}
            <div className="text-sm text-gray-400">
              <span>{pools.length}</span> Pools
            </div>

            {/* Wallet Connect Button / 钱包连接按钮 */}
            <button
              onClick={wallet.connected ? wallet.disconnect : wallet.connect}
              className={`px-4 py-2 rounded font-semibold text-sm transition ${
                wallet.connected
                  ? 'bg-purple-600 hover:bg-purple-700 text-white'
                  : 'bg-purple-900 hover:bg-purple-800 text-purple-200 border border-purple-700'
              }`}
            >
              {wallet.connected
                ? wallet.shortAddress || 'Connected'
                : 'Connect Wallet / 连接钱包'}
            </button>

            {/* Reconnect Button / 重连按钮 */}
            {!connected && (
              <button
                onClick={reconnect}
                className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm transition"
              >
                Reconnect / 重连
              </button>
            )}

            {/* 设置按钮 / Settings Button */}
            <button className="p-2 hover:bg-gray-700 rounded-lg transition">
              <span>⚙️</span>
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区 / Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Error Alert / 错误提示 */}
        {error && (
          <div className="bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-lg mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
            <button
              onClick={reconnect}
              className="px-3 py-1 bg-red-700 hover:bg-red-600 rounded text-sm transition"
            >
              Retry / 重试
            </button>
          </div>
        )}

        {/* Welcome Message / 欢迎消息 */}
        {!connected && !error && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-3xl font-bold mb-2">
              Welcome to Meme Sniper Bot / 欢迎使用 Meme Sniper Bot
            </h2>
            <p className="text-gray-400 mb-8">
              Real-time Solana Meme coin discovery and analysis tool
              <br />
              实时 Solana Meme 币发现和分析工具
            </p>

            <div className="bg-yellow-900/30 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-lg inline-block">
              ⏳ Connecting to backend... / 连接后端中...
            </div>
          </div>
        )}

        {/* Pool List Section / 池列表区域 */}
        {connected && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <span>📡</span>
                <span>LIVE POOLS / 实时池</span>
                {connected && <span className="animate-pulse text-green-400">●</span>}
              </h2>
            </div>

            <PoolList pools={pools} loading={!connected && pools.length === 0} onBuy={handleBuyClick} />
          </section>
        )}
      </main>

      {/* 底部状态栏 / Bottom Status Bar */}
      <footer className="bg-gray-800 border-t border-gray-700 px-6 py-4 mt-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-gray-400">
          <div>
            Built with ❤️ for @Solana_zh x @trendsdotfun Hackathon
          </div>
          <div className="flex items-center gap-4">
            <span>📊 Pools Tracked: {pools.length}</span>
            <span>🔔 Alerts: 0</span>
          </div>
        </div>
      </footer>

      {/* Buy Modal / 买入模态框 */}
      <BuyModal
        pool={selectedPool}
        isOpen={buyModalOpen}
        onClose={handleCloseBuyModal}
        wallet={wallet}
      />
    </div>
  );
}

export default App;

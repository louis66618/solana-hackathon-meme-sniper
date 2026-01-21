/**
 * Meme Sniper Bot - Pool Card Component
 * 池卡片组件
 *
 * Displays individual pool information with risk score and actions
 * 显示单个池信息，包括风险评分和操作按钮
 */

import { useState } from 'react';

function PoolCard({ pool, onBuy }) {
  const [expanded, setExpanded] = useState(false);

  if (!pool) return null;

  // Format numbers / 格式化数字
  const formatNumber = (num) => {
    if (!num) return 'N/A';
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toFixed(2);
  };

  // Get risk level color / 获取风险等级颜色
  const getRiskColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  // Get risk level background / 获取风险等级背景
  const getRiskBg = (score) => {
    if (score >= 80) return 'bg-green-900/30 border-green-700';
    if (score >= 60) return 'bg-yellow-900/30 border-yellow-700';
    if (score >= 40) return 'bg-orange-900/30 border-orange-700';
    return 'bg-red-900/30 border-red-700';
  };

  // Get risk level text / 获取风险等级文本
  const getRiskLevel = (score) => {
    if (score >= 80) return 'LOW RISK / 低风险';
    if (score >= 60) return 'MEDIUM RISK / 中风险';
    if (score >= 40) return 'HIGH RISK / 高风险';
    return 'VERY HIGH RISK / 极高风险';
  };

  const riskScore = pool.rugScore || 0;
  const riskColor = getRiskColor(riskScore);
  const riskBg = getRiskBg(riskScore);
  const riskText = getRiskLevel(riskScore);

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-gray-600 transition">
      {/* Main Card Content / 主要卡片内容 */}
      <div className="p-4">
        {/* Header - Token Info / 头部 - 代币信息 */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold">
              {pool.tokenSymbol?.substring(0, 2).toUpperCase() || '??'}
            </div>
            <div>
              <h3 className="font-bold text-lg">{pool.tokenSymbol || 'UNKNOWN'}/SOL</h3>
              <p className="text-sm text-gray-400">
                {new Date(pool.createdAt || Date.now()).toLocaleTimeString()}
              </p>
            </div>
          </div>

          {/* Risk Score Badge / 风险评分徽章 */}
          <div className={`px-3 py-1 rounded-full text-sm font-bold border ${riskBg} ${riskColor}`}>
            {riskScore}/100
          </div>
        </div>

        {/* Risk Level Indicator / 风险等级指示器 */}
        <div className={`mb-4 px-3 py-2 rounded text-sm ${riskBg}`}>
          <span className="font-semibold">{riskText}</span>
        </div>

        {/* Pool Details / 池详情 */}
        <div className="grid grid-cols-2 gap-3 text-sm mb-4">
          <div>
            <span className="text-gray-400">Liquidity / 流动性:</span>
            <span className="ml-2 font-semibold">{formatNumber(pool.liquidity)} SOL</span>
          </div>
          <div>
            <span className="text-gray-400">Market Cap / 市值:</span>
            <span className="ml-2 font-semibold">{formatNumber(pool.marketCap)} SOL</span>
          </div>
          <div>
            <span className="text-gray-400">Holders / 持有人:</span>
            <span className="ml-2 font-semibold">{pool.holders || 'N/A'}</span>
          </div>
          <div>
            <span className="text-gray-400">Txns / 交易:</span>
            <span className="ml-2 font-semibold">{pool.txns || 'N/A'}</span>
          </div>
        </div>

        {/* Action Buttons / 操作按钮 */}
        <div className="flex gap-2">
          <button
            onClick={() => onBuy && onBuy(pool)}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded font-semibold transition"
          >
            🛒 Buy / 买入
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded transition"
          >
            {expanded ? '▲' : '▼'}
          </button>
        </div>
      </div>

      {/* Expanded Details / 展开详情 */}
      {expanded && (
        <div className="border-t border-gray-700 p-4 bg-gray-900/50">
          {/* Addresses / 地址 */}
          <div className="space-y-2 text-sm mb-4">
            <div>
              <span className="text-gray-400">Pool Address / 池地址:</span>
              <div className="font-mono text-xs break-all bg-gray-800 p-2 rounded mt-1">
                {pool.address || 'N/A'}
              </div>
            </div>
            <div>
              <span className="text-gray-400">Token Address / 代币地址:</span>
              <div className="font-mono text-xs break-all bg-gray-800 p-2 rounded mt-1">
                {pool.tokenAddress || 'N/A'}
              </div>
            </div>
          </div>

          {/* Warnings (if any) / 警告（如果有） */}
          {pool.warnings && pool.warnings.length > 0 && (
            <div className="mb-4">
              <h4 className="text-yellow-400 font-semibold mb-2">⚠️ Warnings / 警告:</h4>
              <ul className="space-y-1">
                {pool.warnings.map((warning, index) => (
                  <li key={index} className="text-sm text-yellow-300 flex items-start gap-2">
                    <span>•</span>
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Recommendations (if any) / 建议（如果有） */}
          {pool.recommendations && pool.recommendations.length > 0 && (
            <div>
              <h4 className="text-blue-400 font-semibold mb-2">💡 Recommendations / 建议:</h4>
              <ul className="space-y-1">
                {pool.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-blue-300 flex items-start gap-2">
                    <span>•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* External Links / 外部链接 */}
          <div className="flex gap-2 mt-4">
            <a
              href={`https://solscan.io/account/${pool.address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm transition"
            >
              Solscan
            </a>
            <a
              href={`https://photon-sol.tinyastro.io/en/lp/${pool.address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm transition"
            >
              Photon
            </a>
            <a
              href={`https://rugcheck.xyz/tokens/${pool.tokenAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-orange-600 hover:bg-orange-700 rounded text-sm transition"
            >
              RugCheck
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default PoolCard;

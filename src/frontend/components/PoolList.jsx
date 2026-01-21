/**
 * Meme Sniper Bot - Pool List Component
 * 池列表组件
 *
 * Displays a list/grid of discovered pools with filtering and sorting
 * 显示发现的池列表/网格，支持筛选和排序
 */

import { useState, useMemo } from 'react';
import PoolCard from './PoolCard';

function PoolList({ pools = [], loading = false, onBuy }) {
  // Filter state / 筛选状态
  const [filter, setFilter] = useState('all'); // all, high, medium, low
  const [sortBy, setSortBy] = useState('latest'); // latest, score, liquidity
  const [showOnlyBuyable, setShowOnlyBuyable] = useState(true);

  // Filter and sort pools / 筛选和排序池
  const filteredPools = useMemo(() => {
    let result = [...pools];

    // Apply risk filter / 应用风险筛选
    if (filter !== 'all') {
      result = result.filter(pool => {
        const score = pool.rugScore || 0;
        switch (filter) {
          case 'high':
            return score >= 70;
          case 'medium':
            return score >= 50 && score < 70;
          case 'low':
            return score < 50;
          default:
            return true;
        }
      });
    }

    // Apply buyable filter / 应用可买入筛选
    if (showOnlyBuyable) {
      result = result.filter(pool => (pool.rugScore || 0) >= 60);
    }

    // Apply sorting / 应用排序
    result.sort((a, b) => {
      switch (sortBy) {
        case 'score':
          return (b.rugScore || 0) - (a.rugScore || 0);
        case 'liquidity':
          return (b.liquidity || 0) - (a.liquidity || 0);
        case 'latest':
        default:
          return (b.createdAt || 0) - (a.createdAt || 0);
      }
    });

    return result;
  }, [pools, filter, sortBy, showOnlyBuyable]);

  return (
    <div>
      {/* Filter Controls / 筛选控件 */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        {/* Risk Filter / 风险筛选 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Risk / 风险:</span>
          <div className="flex gap-1">
            {[
              { value: 'all', label: 'All' },
              { value: 'high', label: 'High Score' },
              { value: 'medium', label: 'Medium' },
              { value: 'low', label: 'Low Score' },
            ].map(option => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={`px-3 py-1 rounded text-sm transition ${
                  filter === option.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Control / 排序控件 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Sort / 排序:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded px-3 py-1 text-sm"
          >
            <option value="latest">Latest / 最新</option>
            <option value="score">Risk Score / 风险评分</option>
            <option value="liquidity">Liquidity / 流动性</option>
          </select>
        </div>

        {/* Buyable Toggle / 可买入开关 */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showOnlyBuyable}
            onChange={(e) => setShowOnlyBuyable(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm text-gray-400">
            Show only buyable (Score ≥ 60) / 仅显示可买入
          </span>
        </label>

        {/* Pool Count / 池数量 */}
        <div className="ml-auto text-sm text-gray-400">
          <span>{filteredPools.length}</span> / <span>{pools.length}</span> pools
        </div>
      </div>

      {/* Loading State / 加载状态 */}
      {loading && (
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-2 animate-spin">⏳</div>
          <p>Loading pools... / 加载池数据...</p>
        </div>
      )}

      {/* Empty State / 空状态 */}
      {!loading && filteredPools.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-2">🔍</div>
          <p>No pools match your filters / 没有匹配的池</p>
          <p className="text-sm mt-2">
            Try adjusting your filters or wait for new pools
            <br />
            尝试调整筛选条件或等待新池
          </p>
        </div>
      )}

      {/* Pool Grid / 池网格 */}
      {!loading && filteredPools.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPools.map(pool => (
            <PoolCard key={pool.address} pool={pool} onBuy={onBuy} />
          ))}
        </div>
      )}
    </div>
  );
}

export default PoolList;

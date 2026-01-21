/**
 * Meme Sniper Bot - Buy Modal Component
 * 买入模态框组件
 *
 * Modal for confirming token purchases with wallet
 * 用于确认代币购买的模态框
 */

import { useState, useEffect } from 'react';

function BuyModal({ pool, isOpen, onClose, wallet }) {
  const [amount, setAmount] = useState(0.1); // Default 0.1 SOL
  const [slippage, setSlippage] = useState(1); // Default 1%
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [executing, setExecuting] = useState(false);
  const [error, setError] = useState(null);

  // API base URL / API 基础地址
  const API_BASE = 'http://localhost:3001';

  // Fetch quote when amount or slippage changes
  // 当数量或滑点变化时获取报价
  useEffect(() => {
    if (!isOpen || !pool || amount <= 0) {
      setQuote(null);
      return;
    }

    const fetchQuote = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${API_BASE}/api/quote`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            inputMint: 'So11111111111111111111111111111111111111112', // SOL
            outputMint: pool.tokenAddress,
            amount: amount,
            slippageBps: slippage * 100, // Convert to basis points / 转换为基点
            inputDecimals: 9,
          }),
        });

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || 'Failed to get quote / 获取报价失败');
        }

        setQuote(data.quote);

        if (data.warnings && data.warnings.length > 0) {
          console.warn('Quote warnings / 报价警告:', data.warnings);
        }
      } catch (err) {
        console.error('Quote error / 报价错误:', err);
        setError(err.message);
        setQuote(null);
      } finally {
        setLoading(false);
      }
    };

    // Debounce quote requests / 防抖报价请求
    const timeoutId = setTimeout(() => {
      fetchQuote();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [isOpen, pool, amount, slippage]);

  // Execute the swap / 执行交换
  const handleBuy = async () => {
    if (!wallet.connected) {
      setError('Please connect your wallet first / 请先连接钱包');
      return;
    }

    if (!quote) {
      setError('Please wait for quote / 请等待报价');
      return;
    }

    setExecuting(true);
    setError(null);

    try {
      // Build swap transaction / 构建交换交易
      const swapResponse = await fetch(`${API_BASE}/api/swap`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          quoteResponse: quote,
          userPublicKey: wallet.publicKey,
          priorityFee: 1000,
        }),
      });

      const swapData = await swapResponse.json();

      if (!swapData.success) {
        throw new Error(swapData.error || 'Failed to build transaction / 构建交易失败');
      }

      // Decode and sign the transaction / 解码并签名交易
      const { Transaction } = await import('@solana/web3.js');
      const swapTransactionBuf = Buffer.from(swapData.swapTransaction, 'base64');
      const transaction = Transaction.from(swapTransactionBuf);

      // Sign and send transaction through wallet / 通过钱包签名并发送交易
      const { signAndSendTransaction } = await import('@solana/wallet-adapter-react');

      // For Phantom direct connection / 对于 Phantom 直接连接
      if (window.solana && window.solana.isPhantom) {
        const { signature } = await window.solana.signAndSendTransaction(transaction);

        console.log('✅ Transaction sent / 交易已发送:', signature);
        alert(`Transaction sent! / 交易已发送！\n\nSignature / 签名:\n${signature}`);

        // Close modal after successful transaction / 成功交易后关闭模态框
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        throw new Error('Phantom wallet not found / 未找到 Phantom 钱包');
      }

    } catch (err) {
      console.error('Buy error / 买入错误:', err);
      setError(err.message);
    } finally {
      setExecuting(false);
    }
  };

  // Quick amount buttons / 快速数量按钮
  const quickAmounts = [0.01, 0.05, 0.1, 0.5, 1];

  // Quick slippage buttons / 快速滑点按钮
  const quickSlippages = [0.5, 1, 2, 3, 5];

  if (!isOpen) return null;
  if (!pool) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl border border-gray-700 w-full max-w-md">
        {/* Header / 头部 */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold">
              {pool.tokenSymbol?.substring(0, 2).toUpperCase() || '??'}
            </div>
            <div>
              <h2 className="font-bold text-lg">Buy {pool.tokenSymbol || 'Token'}</h2>
              <p className="text-sm text-gray-400">买入 {pool.tokenSymbol || '代币'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Body / 内容 */}
        <div className="p-4 space-y-4">
          {/* Wallet Connection Status / 钱包连接状态 */}
          <div className={`p-3 rounded ${wallet.connected ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
            <div className="flex items-center justify-between">
              <span className="text-sm">
                {wallet.connected ? `Connected / 已连接: ${wallet.shortAddress}` : 'Not Connected / 未连接'}
              </span>
              {!wallet.connected && (
                <button
                  onClick={wallet.connect}
                  className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded text-sm"
                >
                  Connect / 连接
                </button>
              )}
            </div>
          </div>

          {/* Amount Input / 数量输入 */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Amount (SOL) / 数量 (SOL)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              step="0.01"
              min="0.001"
              className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
              disabled={!wallet.connected}
            />
            {/* Quick Amount Buttons / 快速数量按钮 */}
            <div className="flex gap-2 mt-2">
              {quickAmounts.map((qa) => (
                <button
                  key={qa}
                  onClick={() => setAmount(qa)}
                  className={`px-3 py-1 rounded text-sm transition ${
                    amount === qa
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  disabled={!wallet.connected}
                >
                  {qa}
                </button>
              ))}
            </div>
          </div>

          {/* Slippage Setting / 滑点设置 */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Slippage / 滑点: {slippage}%
            </label>
            <div className="flex gap-2">
              {quickSlippages.map((qs) => (
                <button
                  key={qs}
                  onClick={() => setSlippage(qs)}
                  className={`flex-1 px-3 py-1 rounded text-sm transition ${
                    slippage === qs
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  disabled={!wallet.connected}
                >
                  {qs}%
                </button>
              ))}
            </div>
          </div>

          {/* Quote Display / 报价显示 */}
          {quote && (
            <div className="bg-gray-900/50 rounded p-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">You Pay / 你支付:</span>
                <span className="font-semibold">{quote.inputAmount} SOL</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">You Receive / 你收到:</span>
                <span className="font-semibold text-green-400">
                  {quote.outputAmount?.toFixed(6) || 'N/A'} {pool.tokenSymbol}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Min Received / 最小收到:</span>
                <span className="font-semibold text-yellow-400">
                  {quote.minOutputAmount?.toFixed(6) || 'N/A'} {pool.tokenSymbol}
                </span>
              </div>
              {quote.priceImpactPct !== undefined && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Price Impact / 价格影响:</span>
                  <span className={`font-semibold ${quote.priceImpactPct > 2 ? 'text-yellow-400' : 'text-green-400'}`}>
                    {quote.priceImpactPct?.toFixed(2)}%
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Loading State / 加载状态 */}
          {loading && (
            <div className="text-center text-gray-400 text-sm">
              Loading quote... / 获取报价中...
            </div>
          )}

          {/* Error Display / 错误显示 */}
          {error && (
            <div className="bg-red-900/30 text-red-400 px-3 py-2 rounded text-sm">
              {error}
            </div>
          )}

          {/* Pool Risk Warning / 池风险警告 */}
          {(pool.rugScore || 0) < 70 && (
            <div className="bg-yellow-900/30 text-yellow-400 px-3 py-2 rounded text-sm">
              ⚠️ High risk token! Be careful. / 高风险代币！请小心。
            </div>
          )}
        </div>

        {/* Footer / 底部 */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleBuy}
            disabled={!wallet.connected || !quote || loading || executing}
            className={`w-full py-3 rounded font-semibold transition ${
              !wallet.connected || !quote || loading || executing
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {executing
              ? 'Executing... / 执行中...'
              : !wallet.connected
              ? 'Connect Wallet / 连接钱包'
              : !quote
              ? 'Loading Quote... / 获取报价中...'
              : `Buy ${pool.tokenSymbol} / 买入 ${pool.tokenSymbol}`}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BuyModal;

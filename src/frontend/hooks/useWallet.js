/**
 * Meme Sniper Bot - Wallet Hook
 * 钱包自定义 Hook
 *
 * Manages Solana wallet connection (Phantom, etc.)
 * 管理 Solana 钱包连接（Phantom 等）
 */

import { useState, useEffect, useCallback, useRef } from 'react';

// Solana wallet adapter imports will be handled dynamically
// to avoid SSR issues with Vite
// Solana 钱包适配器导入将动态处理以避免 Vite 的 SSR 问题

function useWallet() {
  const [wallet, setWallet] = useState(null);
  const [publicKey, setPublicKey] = useState(null);
  const [balance, setBalance] = useState(null);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState(null);

  const walletAdapterRef = useRef(null);
  const checkIntervalRef = useRef(null);

  // Initialize wallet adapter / 初始化钱包适配器
  useEffect(() => {
    const initWallet = async () => {
      try {
        // Check if window.solana exists (Phantom wallet)
        // 检查 window.solana 是否存在（Phantom 钱包）
        if (window.solana && window.solana.isPhantom) {
          walletAdapterRef.current = window.solana;

          // Listen for account changes / 监听账户变化
          window.solana.on('accountChanged', (publicKey) => {
            if (publicKey) {
              setPublicKey(publicKey.toString());
              setConnected(true);
              fetchBalance(publicKey.toString());
            } else {
              setPublicKey(null);
              setBalance(null);
              setConnected(false);
            }
          });

          // Check if already connected / 检查是否已连接
          const response = await window.solana.connect({ onlyIfTrusted: true });
          if (response.publicKey) {
            setPublicKey(response.publicKey.toString());
            setConnected(true);
            await fetchBalance(response.publicKey.toString());
          }
        }
      } catch (err) {
        console.log('No existing wallet connection found / 未找到现有钱包连接');
      }
    };

    initWallet();

    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
    };
  }, []);

  // Fetch SOL balance / 获取 SOL 余额
  const fetchBalance = useCallback(async (pubKey) => {
    try {
      // For now, return a placeholder
      // In production, you'd fetch from RPC endpoint
      // 暂时返回占位符
      // 生产环境中应从 RPC 端点获取
      setBalance({ sol: 0, uiAmount: '0' });
    } catch (err) {
      console.error('Failed to fetch balance / 获取余额失败:', err);
    }
  }, []);

  // Connect wallet / 连接钱包
  const connect = useCallback(async () => {
    if (!window.solana?.isPhantom) {
      setError('Phantom wallet not found. Please install it.');
      // Open Phantom installation page / 打开 Phantom 安装页面
      window.open('https://phantom.app/', '_blank');
      return;
    }

    setConnecting(true);
    setError(null);

    try {
      const response = await window.solana.connect();
      const pubKey = response.publicKey.toString();
      setPublicKey(pubKey);
      setConnected(true);
      setWallet(window.solana);

      await fetchBalance(pubKey);

      console.log('✅ Wallet connected / 钱包已连接:', pubKey);
    } catch (err) {
      console.error('Failed to connect wallet / 连接钱包失败:', err);
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setConnecting(false);
    }
  }, [fetchBalance]);

  // Disconnect wallet / 断开钱包
  const disconnect = useCallback(async () => {
    try {
      if (window.solana) {
        await window.solana.disconnect();
      }
      setPublicKey(null);
      setBalance(null);
      setConnected(false);
      setWallet(null);
      console.log('🔌 Wallet disconnected / 钱包已断开');
    } catch (err) {
      console.error('Failed to disconnect wallet / 断开钱包失败:', err);
    }
  }, []);

  // Sign and send transaction / 签名并发送交易
  const signAndSendTransaction = useCallback(async (transaction) => {
    if (!connected || !wallet) {
      throw new Error('Wallet not connected / 钱包未连接');
    }

    try {
      const { signature } = await wallet.signAndSendTransaction(transaction);
      console.log('✅ Transaction sent / 交易已发送:', signature);
      return signature;
    } catch (err) {
      console.error('Failed to send transaction / 发送交易失败:', err);
      throw err;
    }
  }, [connected, wallet]);

  // Sign transaction only / 仅签名交易
  const signTransaction = useCallback(async (transaction) => {
    if (!connected || !wallet) {
      throw new Error('Wallet not connected / 钱包未连接');
    }

    try {
      const signedTransaction = await wallet.signTransaction(transaction);
      console.log('✅ Transaction signed / 交易已签名');
      return signedTransaction;
    } catch (err) {
      console.error('Failed to sign transaction / 签名交易失败:', err);
      throw err;
    }
  }, [connected, wallet]);

  // Refresh balance / 刷新余额
  const refreshBalance = useCallback(async () => {
    if (publicKey) {
      await fetchBalance(publicKey);
    }
  }, [publicKey, fetchBalance]);

  // Shorten public key for display / 缩短公钥用于显示
  const shortenAddress = useCallback((address, chars = 4) => {
    if (!address) return '';
    return `${address.slice(0, chars)}...${address.slice(-chars)}`;
  }, []);

  return {
    // Wallet state / 钱包状态
    wallet,
    publicKey,
    shortAddress: publicKey ? shortenAddress(publicKey) : null,
    balance,
    connected,
    connecting,
    error,

    // Wallet methods / 钱包方法
    connect,
    disconnect,
    signAndSendTransaction,
    signTransaction,
    refreshBalance,
    shortenAddress,

    // Check if Phantom is available / 检查 Phantom 是否可用
    isPhantomAvailable: window.solana?.isPhantom || false,
  };
}

export default useWallet;

/**
 * Meme Sniper Bot - WebSocket Hook
 * WebSocket 自定义 Hook
 *
 * Manages WebSocket connection for real-time pool updates
 * 管理 WebSocket 连接以获取实时池更新
 */

import { useState, useEffect, useCallback, useRef } from 'react';

// Direct WebSocket connection to backend
// 直接连接到后端 WebSocket
const WS_URL = 'ws://localhost:3001';

function useWebSocket() {
  const [connected, setConnected] = useState(false);
  const [pools, setPools] = useState([]);
  const [error, setError] = useState(null);

  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const reconnectAttempts = useRef(0);
  const MAX_RECONNECT_ATTEMPTS = 5;

  // Process incoming WebSocket message / 处理传入的 WebSocket 消息
  const handleMessage = useCallback((data) => {
    console.log('WebSocket message received / 收到 WebSocket 消息:', data.type);

    switch (data.type) {
      case 'connected':
        console.log('✅ WebSocket connected / WebSocket 已连接');
        break;

      case 'initial':
        // Initial pools sent on connection / 连接时发送的初始池
        setPools(data.pools || []);
        console.log(`📊 Received ${data.pools?.length || 0} initial pools / 收到 ${data.pools?.length || 0} 个初始池`);
        break;

      case 'newPool':
        // New pool discovered / 发现新池
        setPools(prev => {
          // Check if pool already exists / 检查池是否已存在
          const existingIndex = prev.findIndex(p => p.address === data.pool.address);
          if (existingIndex >= 0) {
            // Update existing pool / 更新现有池
            const newPools = [...prev];
            newPools[existingIndex] = data.pool;
            return newPools;
          }
          // Add new pool at the beginning / 在开头添加新池
          return [data.pool, ...prev];
        });
        console.log(`🔥 New pool: ${data.pool?.tokenSymbol}/SOL (Score: ${data.pool?.rugScore})`);
        break;

      case 'pools':
        // Full pool list update / 完整池列表更新
        setPools(data.pools || []);
        break;

      case 'error':
        console.error('❌ WebSocket error / WebSocket 错误:', data.message);
        setError(data.message);
        break;

      case 'rugCheck':
        // Rug check completed for a pool / 池的 Rug 检测完成
        setPools(prev => {
          return prev.map(p => {
            if (p.address === data.poolAddress) {
              return { ...p, ...data.result };
            }
            return p;
          });
        });
        break;

      default:
        console.log('Unknown message type / 未知消息类型:', data.type);
    }
  }, []);

  // Connect to WebSocket / 连接 WebSocket
  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      const ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        console.log('📡 WebSocket connected / WebSocket 已连接');
        setConnected(true);
        setError(null);
        reconnectAttempts.current = 0;

        // Subscribe to pool updates / 订阅池更新
        ws.send(JSON.stringify({ type: 'subscribe' }));
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          handleMessage(data);
        } catch (err) {
          console.error('Failed to parse WebSocket message / 解析 WebSocket 消息失败:', err);
        }
      };

      ws.onclose = (event) => {
        console.log('📡 WebSocket disconnected / WebSocket 已断开');
        setConnected(false);

        // Attempt to reconnect / 尝试重新连接
        if (reconnectAttempts.current < MAX_RECONNECT_ATTEMPTS) {
          reconnectAttempts.current++;
          const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.current), 30000);

          console.log(`🔄 Reconnecting in ${delay / 1000}s... (Attempt ${reconnectAttempts.current}/${MAX_RECONNECT_ATTEMPTS})`);

          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, delay);
        } else {
          console.error('❌ Max reconnection attempts reached / 达到最大重连尝试次数');
          setError('Unable to connect to server. Please refresh the page.');
        }
      };

      ws.onerror = (event) => {
        console.error('WebSocket error / WebSocket 错误:', event);
        setError('Connection error. Please check if the backend is running.');
      };

      wsRef.current = ws;

    } catch (err) {
      console.error('Failed to create WebSocket / 创建 WebSocket 失败:', err);
      setError('Failed to connect to server');
    }
  }, [handleMessage]);

  // Disconnect WebSocket / 断开 WebSocket
  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }

    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    setConnected(false);
  }, []);

  // Send message to WebSocket server / 向 WebSocket 服务器发送消息
  const send = useCallback((message) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
      return true;
    }
    console.warn('Cannot send message: WebSocket not connected / 无法发送消息：WebSocket 未连接');
    return false;
  }, []);

  // Request pool list / 请求池列表
  const refreshPools = useCallback(() => {
    send({ type: 'getPools' });
  }, [send]);

  // Manual reconnect / 手动重连
  const reconnect = useCallback(() => {
    disconnect();
    reconnectAttempts.current = 0;
    connect();
  }, [disconnect, connect]);

  // Auto-connect on mount / 挂载时自动连接
  useEffect(() => {
    connect();

    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    connected,
    pools,
    error,
    send,
    refreshPools,
    reconnect,
  };
}

export default useWebSocket;

/**
 * Meme Sniper Bot - Frontend Entry
 * 前端入口文件
 *
 * Entry point for the React application
 * React 应用的入口点
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

// Create root and render App / 创建根节点并渲染 App
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

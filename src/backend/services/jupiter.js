/**
 * Meme Sniper Bot - Jupiter API Service
 * Jupiter API 服务
 *
 * Handles Jupiter aggregator API for token swapping on Solana
 * 处理 Solana 上代币交换的 Jupiter 聚合器 API
 *
 * Jupiter API Docs: https://station.jup.ag/api/docs
 */

import axios from 'axios';

// Jupiter API endpoints / Jupiter API 端点
const JUPITER_API_BASE = 'https://quote-api.jup.ag/v6';
const JUPITER_QUOTE_API = `${JUPITER_API_BASE}/quote`;
const JUPITER_SWAP_API = `${JUPITER_API_BASE}/swap`;

// Common token addresses / 常用代币地址
const TOKEN_ADDRESSES = {
  SOL: 'So11111111111111111111111111111111111111112', // Native SOL
  USDC: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
  USDT: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
  RAY: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R',
};

/**
 * Jupiter Service Class
 * Jupiter 服务类
 */
class JupiterService {
  constructor() {
    this.axiosInstance = axios.create({
      baseURL: JUPITER_API_BASE,
      timeout: 30000,
    });
  }

  /**
   * Get a swap quote from Jupiter
   * 从 Jupiter 获取交换报价
   *
   * @param {string} inputMint - Input token mint address
   * @param {string} outputMint - Output token mint address
   * @param {number} amount - Amount in base units (lamports/smallest unit)
   * @param {object} options - Additional options
   * @returns {Promise<object>} Quote data
   */
  async getQuote(inputMint, outputMint, amount, options = {}) {
    try {
      const params = {
        inputMint,
        outputMint,
        amount: amount.toString(),
        // Default options / 默认选项
        slippageBps: options.slippageBps || 100, // 1% slippage / 1% 滑点
        onlyDirectRoutes: options.onlyDirectRoutes || false,
        asLegacyTransaction: options.asLegacyTransaction || false,
        // Price impact protection / 价格影响保护
        maxPriceImpactPct: options.maxPriceImpactPct || 5,
      };

      const response = await this.axiosInstance.get('/quote', { params });

      return {
        success: true,
        data: response.data,
        // Parsed values / 解析后的值
        inputAmount: response.data.inAmount,
        outputAmount: response.data.outAmount,
        priceImpactPct: response.data.priceImpactPct,
        routePlan: response.data.routePlan,
      };
    } catch (error) {
      console.error('Jupiter quote error / Jupiter 报价错误:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data?.error || error.message,
      };
    }
  }

  /**
   * Get a swap quote with human-readable amounts
   * 获取可读数量的交换报价
   *
   * @param {string} inputMint - Input token mint address
   * @param {string} outputMint - Output token mint address
   * @param {number} amount - Amount in token units (e.g., 0.1 SOL)
   * @param {number} inputDecimals - Decimals for input token
   * @param {object} options - Additional options
   * @returns {Promise<object>} Quote data
   */
  async getQuoteHumanReadable(inputMint, outputMint, amount, inputDecimals = 9, options = {}) {
    // Convert to base units / 转换为基本单位
    const baseAmount = Math.floor(amount * Math.pow(10, inputDecimals));

    const quote = await this.getQuote(inputMint, outputMint, baseAmount, options);

    if (!quote.success) {
      return quote;
    }

    // Parse output amount / 解析输出数量
    const outputDecimals = outputMint === TOKEN_ADDRESSES.SOL ? 9 : 6; // Default to 6 for most tokens
    const outputAmountHuman = Number(quote.outputAmount) / Math.pow(10, outputDecimals);

    return {
      ...quote,
      inputAmountHuman: amount,
      outputAmountHuman,
      inputDecimals,
      outputDecimals,
    };
  }

  /**
   * Build a swap transaction
   * 构建交换交易
   *
   * @param {object} quoteResponse - Quote response from getQuote
   * @param {string} userPublicKey - User's public key
   * @param {object} options - Additional options
   * @returns {Promise<object>} Swap transaction data
   */
  async buildSwapTransaction(quoteResponse, userPublicKey, options = {}) {
    try {
      const swapRequest = {
        quoteResponse,
        userPublicKey: userPublicKey.toString(),
        dynamicComputeUnitLimit: true,
        prioritizationFeeLamports: options.priorityFee || 1000,
      };

      const response = await this.axiosInstance.post('/swap', swapRequest);

      return {
        success: true,
        data: response.data,
        swapTransaction: response.data.swapTransaction,
      };
    } catch (error) {
      console.error('Jupiter swap build error / Jupiter 交换构建错误:', error.response?.data || error.message);
      return {
        success: false,
        error: error.response?.data?.error || error.message,
      };
    }
  }

  /**
   * Execute a swap transaction (requires signed transaction from frontend)
   * 执行交换交易（需要来自前端签名的交易）
   *
   * @param {string} swapTransaction - Base64 encoded swap transaction
   * @param {object} connection - Solana connection instance
   * @returns {Promise<object>} Transaction result
   */
  async executeSwap(swapTransaction, connection) {
    try {
      // Decode and send transaction
      // This would typically be done on the frontend with the wallet
      // 这是通常在通过钱包在前端完成的操作
      // The backend just builds the transaction, frontend signs and sends
      // 后端只构建交易，前端签名并发送

      return {
        success: true,
        message: 'Transaction prepared for signing / 交易已准备好签名',
      };
    } catch (error) {
      console.error('Swap execution error / 交换执行错误:', error.message);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Get tokens list from Jupiter
   * 从 Jupiter 获取代币列表
   *
   * @returns {Promise<object>} Token list
   */
  async getTokenList() {
    try {
      const response = await this.axiosInstance.get('/tokens');
      return {
        success: true,
        tokens: response.data,
      };
    } catch (error) {
      console.error('Failed to get token list / 获取代币列表失败:', error.message);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Calculate minimum output amount with slippage
   * 计算带滑点的最小输出数量
   *
   * @param {number} outputAmount - Expected output amount
   * @param {number} slippageBps - Slippage in basis points (100 = 1%)
   * @returns {number} Minimum output amount
   */
  calculateMinOutput(outputAmount, slippageBps = 100) {
    return outputAmount * (1 - slippageBps / 10000);
  }

  /**
   * Validate quote before execution
   * 执行前验证报价
   *
   * @param {object} quote - Quote data
   * @param {object} options - Validation options
   * @returns {object} Validation result
   */
  validateQuote(quote, options = {}) {
    const warnings = [];
    const errors = [];

    // Check price impact / 检查价格影响
    if (quote.priceImpactPct > (options.maxPriceImpact || 5)) {
      errors.push(`High price impact: ${quote.priceImpactPct.toFixed(2)}%`);
    } else if (quote.priceImpactPct > (options.warningPriceImpact || 2)) {
      warnings.push(`Moderate price impact: ${quote.priceImpactPct.toFixed(2)}%`);
    }

    // Check if route exists / 检查路由是否存在
    if (!quote.routePlan || quote.routePlan.length === 0) {
      errors.push('No route found for this swap / 未找到此交换的路由');
    }

    return {
      valid: errors.length === 0,
      warnings,
      errors,
    };
  }

  /**
   * Helper: Get SOL address / 辅助函数：获取 SOL 地址
   */
  getSOLAddress() {
    return TOKEN_ADDRESSES.SOL;
  }

  /**
   * Helper: Get USDC address / 辅助函数：获取 USDC 地址
   */
  getUSDCAddress() {
    return TOKEN_ADDRESSES.USDC;
  }

  /**
   * Helper: Get USDT address / 辅助函数：获取 USDT 地址
   */
  getUSDTAddress() {
    return TOKEN_ADDRESSES.USDT;
  }
}

// Export singleton instance / 导出单例实例
const jupiterService = new JupiterService();

export default jupiterService;
export { JupiterService, TOKEN_ADDRESSES };

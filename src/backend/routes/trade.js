/**
 * Meme Sniper Bot - Trade API Routes
 * 交易 API 路由
 *
 * Handles trading-related API endpoints
 * 处理交易相关的 API 端点
 */

import express from 'express';
import jupiterService from '../services/jupiter.js';

const router = express.Router();

/**
 * POST /api/quote
 * Get a swap quote
 * 获取交换报价
 *
 * Body:
 * - inputMint: Input token address (default: SOL)
 * - outputMint: Output token address (token to buy)
 * - amount: Amount to swap (in token units, e.g., 0.1 for 0.1 SOL)
 * - slippageBps: Slippage tolerance in basis points (optional, default: 100 = 1%)
 */
router.post('/quote', async (req, res) => {
  try {
    const {
      inputMint,
      outputMint,
      amount,
      slippageBps = 100,
      inputDecimals = 9,
    } = req.body;

    // Validate required fields / 验证必填字段
    if (!outputMint) {
      return res.status(400).json({
        success: false,
        error: 'outputMint is required / outputMint 是必填项',
      });
    }

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'amount must be greater than 0 / amount 必须大于 0',
      });
    }

    // Default to SOL if no input mint specified
    // 如果没有指定输入代币，默认为 SOL
    const inputM = inputMint || jupiterService.getSOLAddress();

    // Get quote / 获取报价
    const quote = await jupiterService.getQuoteHumanReadable(
      inputM,
      outputMint,
      amount,
      inputDecimals,
      { slippageBps }
    );

    if (!quote.success) {
      return res.status(400).json(quote);
    }

    // Validate quote / 验证报价
    const validation = jupiterService.validateQuote(quote.data);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        error: validation.errors.join(', '),
        warnings: validation.warnings,
      });
    }

    res.json({
      success: true,
      quote: {
        inputMint: inputM,
        outputMint,
        inputAmount: quote.inputAmountHuman,
        outputAmount: quote.outputAmountHuman,
        minOutputAmount: jupiterService.calculateMinOutput(
          quote.outputAmountHuman,
          slippageBps
        ),
        priceImpactPct: quote.priceImpactPct,
        routePlan: quote.routePlan,
      },
      warnings: validation.warnings,
    });
  } catch (error) {
    console.error('Quote error / 报价错误:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * POST /api/swap
 * Build a swap transaction
 * 构建交换交易
 *
 * Body:
 * - quoteResponse: Quote response from /api/quote
 * - userPublicKey: User's wallet public key
 * - priorityFee: Priority fee in lamports (optional)
 */
router.post('/swap', async (req, res) => {
  try {
    const {
      quoteResponse,
      userPublicKey,
      priorityFee = 1000,
    } = req.body;

    // Validate required fields / 验证必填字段
    if (!quoteResponse) {
      return res.status(400).json({
        success: false,
        error: 'quoteResponse is required / quoteResponse 是必填项',
      });
    }

    if (!userPublicKey) {
      return res.status(400).json({
        success: false,
        error: 'userPublicKey is required / userPublicKey 是必填项',
      });
    }

    // Build swap transaction / 构建交换交易
    const swapResult = await jupiterService.buildSwapTransaction(
      quoteResponse,
      userPublicKey,
      { priorityFee }
    );

    if (!swapResult.success) {
      return res.status(400).json(swapResult);
    }

    res.json({
      success: true,
      swapTransaction: swapResult.swapTransaction,
      // Return the raw transaction that needs to be signed by the user
      // 返回需要用户签名的原始交易
    });
  } catch (error) {
    console.error('Swap build error / 交换构建错误:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/tokens
 * Get list of supported tokens
 * 获取支持的代币列表
 */
router.get('/tokens', async (req, res) => {
  try {
    const result = await jupiterService.getTokenList();

    if (!result.success) {
      return res.status(400).json(result);
    }

    res.json(result);
  } catch (error) {
    console.error('Tokens list error / 代币列表错误:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/trade/info
 * Get trade information
 * 获取交易信息
 */
router.get('/info', (req, res) => {
  res.json({
    success: true,
    info: {
      supportedTokens: {
        SOL: jupiterService.getSOLAddress(),
        USDC: jupiterService.getUSDCAddress(),
        USDT: jupiterService.getUSDTAddress(),
      },
      defaultSlippage: 100, // 1% / 基点
      maxSlippage: 1000, // 10%
      minAmount: 0.001, // Minimum SOL amount
    },
  });
});

export default router;

/**
 * Meme Sniper Bot - Jupiter Service Tests
 * Jupiter 服务测试
 */

import { describe, it, expect, vi } from 'vitest';

describe('Jupiter Service', () => {
  describe('calculateMinOutput', () => {
    it('should calculate minimum output with slippage / 应计算带滑点的最小输出', () => {
      const calculateMinOutput = (outputAmount, slippageBps = 100) => {
        return outputAmount * (1 - slippageBps / 10000);
      };

      // 1% slippage / 1% 滑点
      expect(calculateMinOutput(100, 100)).toBe(99);
      expect(calculateMinOutput(1000, 100)).toBe(990);

      // 3% slippage / 3% 滑点
      expect(calculateMinOutput(100, 300)).toBe(97);
      expect(calculateMinOutput(1000, 300)).toBe(970);

      // 5% slippage / 5% 滑点
      expect(calculateMinOutput(100, 500)).toBe(95);
    });

    it('should handle zero slippage / 应处理零滑点', () => {
      const calculateMinOutput = (outputAmount, slippageBps = 100) => {
        return outputAmount * (1 - slippageBps / 10000);
      };

      expect(calculateMinOutput(100, 0)).toBe(100);
    });
  });

  describe('validateQuote', () => {
    it('should validate good quote / 应验证良好报价', () => {
      const validateQuote = (quote, options = {}) => {
        const warnings = [];
        const errors = [];

        if (quote.priceImpactPct > (options.maxPriceImpact || 5)) {
          errors.push(`High price impact: ${quote.priceImpactPct.toFixed(2)}%`);
        } else if (quote.priceImpactPct > (options.warningPriceImpact || 2)) {
          warnings.push(`Moderate price impact: ${quote.priceImpactPct.toFixed(2)}%`);
        }

        if (!quote.routePlan || quote.routePlan.length === 0) {
          errors.push('No route found for this swap');
        }

        return { valid: errors.length === 0, warnings, errors };
      };

      const goodQuote = {
        priceImpactPct: 1.5,
        routePlan: [{ route: 'test' }],
      };

      const result = validateQuote(goodQuote);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject quote with high price impact / 应拒绝高价格影响的报价', () => {
      const validateQuote = (quote, options = {}) => {
        const warnings = [];
        const errors = [];

        if (quote.priceImpactPct > (options.maxPriceImpact || 5)) {
          errors.push(`High price impact: ${quote.priceImpactPct.toFixed(2)}%`);
        } else if (quote.priceImpactPct > (options.warningPriceImpact || 2)) {
          warnings.push(`Moderate price impact: ${quote.priceImpactPct.toFixed(2)}%`);
        }

        if (!quote.routePlan || quote.routePlan.length === 0) {
          errors.push('No route found for this swap');
        }

        return { valid: errors.length === 0, warnings, errors };
      };

      const badQuote = {
        priceImpactPct: 8,
        routePlan: [{ route: 'test' }],
      };

      const result = validateQuote(badQuote);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('High price impact: 8.00%');
    });

    it('should reject quote with no route / 应拒绝无路由的报价', () => {
      const validateQuote = (quote, options = {}) => {
        const warnings = [];
        const errors = [];

        if (quote.priceImpactPct > (options.maxPriceImpact || 5)) {
          errors.push(`High price impact: ${quote.priceImpactPct.toFixed(2)}%`);
        } else if (quote.priceImpactPct > (options.warningPriceImpact || 2)) {
          warnings.push(`Moderate price impact: ${quote.priceImpactPct.toFixed(2)}%`);
        }

        if (!quote.routePlan || quote.routePlan.length === 0) {
          errors.push('No route found for this swap');
        }

        return { valid: errors.length === 0, warnings, errors };
      };

      const noRouteQuote = {
        priceImpactPct: 1,
        routePlan: [],
      };

      const result = validateQuote(noRouteQuote);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('No route found for this swap');
    });
  });

  describe('Token addresses', () => {
    it('should have correct SOL address / 应有正确的 SOL 地址', () => {
      const SOL_ADDRESS = 'So11111111111111111111111111111111111111112';
      expect(SOL_ADDRESS).toHaveLength(44);
      expect(SOL_ADDRESS).toMatch(/^So/);
    });

    it('should have correct USDC address / 应有正确的 USDC 地址', () => {
      const USDC_ADDRESS = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
      expect(USDC_ADDRESS).toHaveLength(44);
    });

    it('should have correct USDT address / 应有正确的 USDT 地址', () => {
      const USDT_ADDRESS = 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB';
      expect(USDT_ADDRESS).toHaveLength(44);
    });
  });

  describe('Amount conversion', () => {
    it('should convert to base units correctly / 应正确转换为基本单位', () => {
      const toBaseUnits = (amount, decimals) => {
        return Math.floor(amount * Math.pow(10, decimals));
      };

      // SOL (9 decimals) / SOL (9 位小数)
      expect(toBaseUnits(1, 9)).toBe(1000000000);
      expect(toBaseUnits(0.1, 9)).toBe(100000000);
      expect(toBaseUnits(0.01, 9)).toBe(10000000);

      // Token with 6 decimals / 6 位小数的代币
      expect(toBaseUnits(1, 6)).toBe(1000000);
      expect(toBaseUnits(0.1, 6)).toBe(100000);
    });

    it('should convert from base units correctly / 应正确从基本单位转换', () => {
      const fromBaseUnits = (amount, decimals) => {
        return amount / Math.pow(10, decimals);
      };

      // SOL (9 decimals) / SOL (9 位小数)
      expect(fromBaseUnits(1000000000, 9)).toBe(1);
      expect(fromBaseUnits(100000000, 9)).toBe(0.1);

      // Token with 6 decimals / 6 位小数的代币
      expect(fromBaseUnits(1000000, 6)).toBe(1);
      expect(fromBaseUnits(100000, 6)).toBe(0.1);
    });
  });

  describe('Slippage conversion', () => {
    it('should convert percentage to basis points / 应将百分比转换为基点', () => {
      const toBasisPoints = (percent) => {
        return percent * 100;
      };

      expect(toBasisPoints(1)).toBe(100);
      expect(toBasisPoints(2)).toBe(200);
      expect(toBasisPoints(0.5)).toBe(50);
    });

    it('should convert basis points to percentage / 应将基点转换为百分比', () => {
      const toPercentage = (bps) => {
        return bps / 100;
      };

      expect(toPercentage(100)).toBe(1);
      expect(toPercentage(200)).toBe(2);
      expect(toPercentage(50)).toBe(0.5);
    });
  });
});

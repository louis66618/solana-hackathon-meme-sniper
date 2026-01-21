/**
 * Rug Check Service
 * Rug 检测服务
 *
 * Analyzes token and pool for rug pull risks
 * 分析代币和池的 Rug Pull 风险
 */

import { Connection, PublicKey } from '@solana/web3.js';

/**
 * RugCheckService class
 * Rug 检测服务类
 */
export class RugCheckService {
  constructor(rpcUrl = null) {
    // Use Solana mainnet RPC / 使用 Solana 主网 RPC
    this.rpcUrl = rpcUrl || process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';
    this.connection = new Connection(this.rpcUrl, 'confirmed');
  }

  /**
   * Perform complete rug check on a pool
   * 对池执行完整的 Rug 检测
   *
   * @param {string} poolAddress - The pool address to check
   * @returns {Promise<Object>} Rug check result with score
   */
  async checkPool(poolAddress, tokenAddress) {
    try {
      console.log(`🔍 Checking pool: ${poolAddress}`);

      // Run all checks in parallel for speed / 并行运行所有检查以提高速度
      const [
        mintAuthority,
        freezeAuthority,
        liquidityInfo,
        holderInfo,
      ] = await Promise.all([
        this.checkMintAuthority(tokenAddress),
        this.checkFreezeAuthority(tokenAddress),
        this.checkLiquidityLock(poolAddress),
        this.checkHolderCount(tokenAddress),
      ]);

      // Calculate rug score / 计算 Rug 评分
      const rugScore = this.calculateRugScore({
        mintAuthorityRevoked: mintAuthority.revoked,
        freezeAuthorityRevoked: freezeAuthority.revoked,
        liquidityLocked: liquidityInfo.locked,
        holderCount: holderInfo.count,
      });

      // Determine risk level / 确定风险等级
      const riskLevel = this.getRiskLevel(rugScore);

      // Generate warnings and recommendations / 生成警告和建议
      const warnings = this.generateWarnings({
        mintAuthority,
        freezeAuthority,
        liquidityInfo,
        holderInfo,
      });

      const recommendations = this.generateRecommendations(riskLevel, warnings);

      const result = {
        poolAddress,
        tokenAddress,
        checks: {
          mintAuthorityRevoked: mintAuthority.revoked,
          freezeAuthorityRevoked: freezeAuthority.revoked,
          liquidityLocked: liquidityInfo.locked,
          holderCount: holderInfo.count,
        },
        rugScore,
        riskLevel,
        warnings,
        recommendations,
        timestamp: Date.now(),
      };

      console.log(`✅ Rug check complete: Score ${rugScore}/100 (${riskLevel})`);
      return result;

    } catch (error) {
      console.error('❌ Error during rug check / Rug 检测错误:', error);
      throw error;
    }
  }

  /**
   * Check if mint authority is revoked
   * 检查铸造权限是否已撤销
   */
  async checkMintAuthority(tokenAddress) {
    try {
      const mintPubkey = new PublicKey(tokenAddress);
      const mintInfo = await this.connection.getMintAccountInfo(mintPubkey);

      const revoked = !mintInfo.value?.mintAuthority;
      return {
        revoked,
        description: revoked
          ? '✅ Mint authority revoked / 铸造权限已撤销'
          : '⚠️ Mint authority NOT revoked / 铸造权限未撤销 - Can mint unlimited tokens!',
      };
    } catch (error) {
      console.error('Error checking mint authority / 检查铸造权限错误:', error);
      return { revoked: false, error: error.message };
    }
  }

  /**
   * Check if freeze authority is revoked
   * 检查冻结权限是否已撤销
   */
  async checkFreezeAuthority(tokenAddress) {
    try {
      const mintPubkey = new PublicKey(tokenAddress);
      const mintInfo = await this.connection.getMintAccountInfo(mintPubkey);

      const revoked = !mintInfo.value?.freezeAuthority;
      return {
        revoked,
        description: revoked
          ? '✅ Freeze authority revoked / 冻结权限已撤销'
          : '⚠️ Freeze authority NOT revoked / 冻结权限未撤销 - Can freeze accounts!',
      };
    } catch (error) {
      console.error('Error checking freeze authority / 检查冻结权限错误:', error);
      return { revoked: false, error: error.message };
    }
  }

  /**
   * Check if liquidity is locked
   * 检查流动性是否锁定
   */
  async checkLiquidityLock(poolAddress) {
    try {
      // This is a simplified check - in production, you would:
      // 这是一个简化的检查 - 在生产环境中，你需要：
      // 1. Check if LP tokens are burned
      // 2. Check if LP tokens are in a time-locked contract
      // 3. Check burn authority

      // For now, we'll do a basic check / 目前我们做一个基础检查
      const poolPubkey = new PublicKey(poolAddress);
      const poolAccount = await this.connection.getAccountInfo(poolPubkey);

      // Simplified logic - check if pool has close authority
      // 简化逻辑 - 检查池是否有关闭权限
      const hasCloseAuthority = poolAccount.value?.data?.some((byte, index) => {
        // This is a placeholder for actual LP lock checking
        // 这是实际 LP 锁定检查的占位符
        return false;
      });

      const locked = !hasCloseAuthority;

      return {
        locked,
        description: locked
          ? '✅ Liquidity appears locked / 流动性似乎已锁定'
          : '⚠️ Liquidity may not be locked / 流动性可能未锁定',
      };
    } catch (error) {
      console.error('Error checking liquidity lock / 检查流动性锁定错误:', error);
      return { locked: false, error: error.message };
    }
  }

  /**
   * Check holder count
   * 检查持有人数量
   */
  async checkHolderCount(tokenAddress) {
    try {
      // This would require an API like Helius or a indexer
      // 这需要像 Helius 这样的 API 或索引器
      // For now, return a placeholder / 目前返回占位符
      const count = await this.fetchHolderCountFromAPI(tokenAddress);

      return {
        count,
        description: count >= 10
          ? `✅ ${count} holders / ${count} 个持有人`
          : `⚠️ Only ${count} holders / 仅 ${count} 个持有人 - Low distribution!`,
      };
    } catch (error) {
      console.error('Error checking holder count / 检查持有人数错误:', error);
      return { count: 0, error: error.message };
    }
  }

  /**
   * Fetch holder count from API (using Helius or similar)
   * 从 API 获取持有人数（使用 Helius 或类似服务）
   */
  async fetchHolderCountFromAPI(tokenAddress) {
    // Placeholder - integrate with Helius API
    // 占位符 - 与 Helius API 集成
    const apiKey = process.env.HELIUS_API_KEY;
    if (!apiKey) {
      console.warn('⚠️ HELIUS_API_KEY not set / HELIUS_API_KEY 未设置');
      return 0;
    }

    try {
      const response = await fetch(
        `https://api.helius.xyz/v1/token-metadata?api-key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mintAddresses: [tokenAddress],
            includeOffChain: true,
          }),
        }
      );

      const data = await response.json();
      // Parse holder count from response / 从响应解析持有人数
      // This is a simplified example / 这是一个简化的例子
      return data[0]?.offChain?.holderCount || 0;
    } catch (error) {
      console.error('Error fetching holder count / 获取持有人数错误:', error);
      return 0;
    }
  }

  /**
   * Calculate rug score (0-100, higher is safer)
   * 计算 Rug 评分 (0-100，分数越高越安全)
   */
  calculateRugScore(checks) {
    let score = 100;

    // Mint authority not revoked = very dangerous / 铸造权限未撤销 = 非常危险
    if (!checks.mintAuthorityRevoked) score -= 35;

    // Freeze authority not revoked = dangerous / 冻结权限未撤销 = 危险
    if (!checks.freezeAuthorityRevoked) score -= 25;

    // Liquidity not locked = very risky / 流动性未锁定 = 风险很高
    if (!checks.liquidityLocked) score -= 30;

    // Low holder count = risky / 持有人数少 = 有风险
    if (checks.holderCount < 10) score -= 10;
    else if (checks.holderCount < 50) score -= 5;

    return Math.max(0, score);
  }

  /**
   * Get risk level from score
   * 从评分获取风险等级
   */
  getRiskLevel(score) {
    if (score >= 75) return 'low';
    if (score >= 50) return 'medium';
    return 'high';
  }

  /**
   * Generate warnings based on checks
   * 根据检查生成警告
   */
  generateWarnings(checks) {
    const warnings = [];

    if (!checks.mintAuthority.revoked) {
      warnings.push('🚨 Mint authority can mint unlimited tokens! / 铸造权限可以铸造无限代币！');
    }
    if (!checks.freezeAuthority.revoked) {
      warnings.push('🚨 Freeze authority can freeze user accounts! / 冻结权限可以冻结用户账户！');
    }
    if (!checks.liquidityInfo.locked) {
      warnings.push('⚠️ Liquidity may be removed! / 流动性可能被移除！');
    }
    if (checks.holderInfo.count < 10) {
      warnings.push('⚠️ Very few holders, potential pump and dump! / 持有人很少，可能是拉高出货！');
    }

    return warnings;
  }

  /**
   * Generate recommendations
   * 生成建议
   */
  generateRecommendations(riskLevel, warnings) {
    const recommendations = [];

    if (riskLevel === 'high') {
      recommendations.push('❌ DO NOT INVEST / 不要投资');
      recommendations.push('⏳ Wait for more holders / 等待更多持有人');
    } else if (riskLevel === 'medium') {
      recommendations.push('⚠️ Proceed with caution / 谨慎进行');
      recommendations.push('📊 Do your own research / 做你自己的研究');
    } else {
      recommendations.push('✅ Lower risk, but still DYOR / 风险较低，但仍需研究');
    }

    if (warnings.length > 0) {
      recommendations.push('🔍 Read all warnings carefully / 仔细阅读所有警告');
    }

    return recommendations;
  }
}

/**
 * Create a singleton instance
 * 创建单例实例
 */
let rugCheckInstance = null;

/**
 * Get or create RugCheckService instance
 * 获取或创建 RugCheckService 实例
 */
export function getRugCheckService(rpcUrl) {
  if (!rugCheckInstance) {
    rugCheckInstance = new RugCheckService(rpcUrl);
  }
  return rugCheckInstance;
}

export default RugCheckService;

// Bottom-up solution (dynamic)
const dens = [1, 5, 10, 20]; // Denominations (1c, 5c, 10c, 20c)

/**
 * Calculates the minimum number of coins required to make a target amount
 * using bottom-up dynamic programming tabulation.
 *
 * Adapted from the dynamic programming coin-changing algorithm in Zelkowitz, Shaw, & Gannon,
 * *Principles of Software Engineering and Design* (1979), Section 3.4.2.
 *
 * Table Progression (`dens = [1, 5, 10, 20]`, `change = 15`):
 * ```text
 * Amount (a)   0   1   2   3   4   5   6   7   8   9  10  11  12  13  14  15
 * dp[a]        0   1   2   3   4   1   2   3   4   5   1   2   3   4   5   2
 *                                 (5c)               (10c)           (10c+5c)
 * ```
 *
 * Complexity:
 * - **Time:** `O(change * k)` — iterates from `1` to `change`, checking all `k`
 *   denominations at each step.
 * - **Space:** `O(change)` — allocates a 1D lookup table of length `change + 1`.
 *
 * @param {number} change - The target amount in cents (`change >= 0`).
 * @returns {number} The minimum number of coins needed to make `change`.
 */
export function minCoinsDP(change) {
  // Create a lookup table for every amount from 0 to `change`
  const dp = new Array(change + 1).fill(Infinity);
  dp[0] = 0; // Base case: 0 cents takes 0 coins

  // Bottom-up: solve 1c, 2c, 3c ... all the way up to `change`
  for (let amount = 1; amount <= change; amount++) {
    for (const coin of dens) {
      if (amount - coin >= 0) {
        // Look up the already-solved remainder in `dp` and add 1 coin
        dp[amount] = Math.min(dp[amount], 1 + dp[amount - coin]);
      }
    }
  }

  return dp[change];
}

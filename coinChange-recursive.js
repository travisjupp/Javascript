// Top-down solution
const dens = [1, 5, 10, 20]; // Denominations (1c, 5c, 10c, 20c)

/**
  * Calculates the minimum number of coins required to make a target amount
  * using top-down recursive search across available denominations.
  *
  * Adapted from the recursive coin-changing algorithm in Zelkowitz, Shaw, & Gannon,
  * *Principles of Software Engineering and Design* (1979), Section 3.4.1.
  *
  * Decision Tree (`dens = [1, 5, 10, 20]`, `coins(3, 40)`):
  * ```text
  * coins(3, 40) [20c]
  *  ├── i = 0 (0x20c) -> 0 + coins(2, 40) = 4
  *  ├── i = 1 (1x20c) -> 1 + coins(2, 20) = 3
  *  └── i = 2 (2x20c) -> 2 + coins(2, 0)  = 2  <-- optimal
  * ```
  *
  * Complexity:
  * - **Time:** Exponential (`O((change / minDenom)^k)`) — recomputes overlapping
  *   sub-amounts across recursive branches.
  * - **Space:** `O(k)` — maximum recursion call-stack depth equals the number of
  *   denominations (`k = dens.length`).
  *
  * @param {number} d_idx - The 0-based index of the largest denomination currently considered.
  * @param {number} change - The remaining target amount in cents (`change >= 0`).
  * @returns {number} The minimum number of coins needed to make `change`.
  */
export function coins(d_idx, change) {
  // Base case: down to index 0 (the 1-cent penny)
  if (d_idx === 0) {
    return Math.floor(change / dens[0]);
  }

  let minNumberCoins = Infinity;
  const maxCoinsOfThisDenom = Math.floor(change / dens[d_idx]);

  // Try using 0, 1, 2, ... up to maxCoinsOfThisDenom of dens[d_idx]
  for (let i = 0; i <= maxCoinsOfThisDenom; i++) {
    const remainder = change - i * dens[d_idx];
    const totalCoins = i + coins(d_idx - 1, remainder);

    minNumberCoins = Math.min(minNumberCoins, totalCoins);
  }

  return minNumberCoins;
}

// PSED79
// Gannon & Zelkowitz' Coin Changing Problem (Dynamic Programming):

// JS implemetation (bottom-up solution)
const dens = [1, 5, 10, 20]; // Denominations (1c, 5c, 10c, 20c)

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

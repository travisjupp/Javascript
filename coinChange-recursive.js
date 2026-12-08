// PSED79
// Gannon & Zelkowitz' intro to The Coin Changing Problem:

// COINS :procedure(N,CHANGE) recursive returns(FIXED BINARY);
// if N = 1
// 	then
// 		return(CHANGE/V(1));
// 	else do;
// 		do I = 0 to CHANGE/V(N); /* I=0 is possible */
// 		     MIN_NUMBER = min(I + COINS(N-1,CHANGE-I*V(N)))
//                      for all I;
// 			end;
// 		return(MIN_NUMBER) :
// 		end;
// 	end COINS;

// JS implementation (top-down solution):
const dens = [1, 5, 10, 20]; // Denominations (1c, 5c, 10c, 20c)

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

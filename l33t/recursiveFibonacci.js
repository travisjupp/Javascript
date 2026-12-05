// https://leetcode.com/problems/fibonacci-number/
// The algorithms growth rate doubles every time the input data set is added.
// This means the time complexity is exponential with an order O(2^n).
// https://www.freecodecamp.org/news/big-o-cheat-sheet-time-complexity-chart/

// Fib.  0    1    1    2    3    5    8   ...  fib(n)
//       |    |    |    |    |    |    |         |
// Pos. F_0  F_1  F_2  F_3  F_4  F_5  F_6  ...  F_n

export const fibStore = {
  _memo: {},
  get cache() {
    return this._memo;
  },
  set cache([n, val]) {
    this._memo[n] = val;
  },
};

export const mathOps = {
  fib(n) {
    if (n <= 1) return n;
    if (n in fibStore.cache) return fibStore.cache[n];

    const result = mathOps.fib(n - 1) + mathOps.fib(n - 2);
    fibStore.cache = [n, result];
    return result;
  },
};

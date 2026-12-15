// https://leetcode.com/problems/fibonacci-number/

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
  /**
   * Calculates the nth Fibonacci number using top-down recursion with memoization.
   *
   * Sequence Mapping:
   * ```text
   * Fib.  0    1    1    2    3    5    8    ...  fib(n)
   *       |    |    |    |    |    |    |          |
   * Pos. F_0  F_1  F_2  F_3  F_4  F_5  F_6   ...  F_n
   * ```
   *
   * Complexity:
   * - **Time:** `O(n)` with memoization — each subproblem from `2` to `n` is computed
   *   once and cached in `O(1)` time (`2n - 1` total calls for `n >= 2`), compared to
   *   `O(2^n)` (tight bound: `O(1.618^n)`) without memoization.
   * - **Space:** `O(n)` — requires `O(n)` maximum recursion stack depth plus `O(n)`
   *   memory to store cached results.
   *
   * @param {number} n - The 0-based position in the Fibonacci sequence (`n >= 0`).
   * @returns {number} The Fibonacci value at position `n`.
   */
  fib(n) {
    if (n <= 1) return n;
    if (n in fibStore.cache) return fibStore.cache[n];

    const result = mathOps.fib(n - 1) + mathOps.fib(n - 2);
    fibStore.cache = [n, result];
    return result;
  },
};

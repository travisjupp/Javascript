/**
 * Calculates the nth Fibonacci number using bottom-up dynamic programming
 * with a constant-space sliding window.
 *
 * Adapted from the bottom-up sliding-window Fibonacci algorithm in Zelkowitz, 
 * Shaw, & Gannon, Principles of Software Engineering and Design (1979), 
 * Section 3.1.2
 *
 * Window Progression (`n = 5`):
 * ```text
 * Step   oldVal (F_{i-2})   newVal (F_{i-1})   nextVal (F_i)
 * Init          0                  1                 1
 * i = 2         1                  1                 1
 * i = 3         1                  2                 2
 * i = 4         2                  3                 3
 * i = 5         3                  5                 5
 * ```
 *
 * Complexity:
 * - **Time:** `O(n)` — executes a single linear loop from `2` to `n`.
 * - **Space:** `O(1)` — maintains only three scalar variables (`oldVal`, `newVal`,
 *   `nextVal`) instead of allocating an `O(n)` lookup table.
 *
 * @param {number} n - The 0-based position in the Fibonacci sequence (`n >= 0`).
 * @returns {number} The Fibonacci value at position `n`.
 */
export function fib(n) {
  if (n === 0) return 0;

  // Init fib(0) and fib(1)
  let oldVal = 0; // F_{i-2}
  let newVal = 1; // F_{i-1}
  let nextVal = 1; // F_i (old + new)

  /* Slide the 2-number window forward up to n */
  for (let i = 2; i <= n; i++) {
    /* fib(i) = fib(i-1) + fib(i-2) */
    nextVal = oldVal + newVal;
    /* Save previous two values */
    oldVal = newVal;
    newVal = nextVal;
  }

  return nextVal;
}

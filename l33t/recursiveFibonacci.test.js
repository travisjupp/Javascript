import {jest} from '@jest/globals';
import util from 'node:util';
import {style} from '../styles.js';
util.inspect.defaultOptions.depth = null; // show full objects

// suppress jests tracing console logs
import console from 'console';
const jestConsole = console;
import {mathOps, fibStore} from './recursiveFibonacci.js';

beforeEach(() => {
  global.console = console;
  console.log(style.testStylesBefore(expect));
  const originalFib = mathOps.fib.bind(mathOps);
  let depth = 0;

  jest.spyOn(mathOps, 'fib').mockImplementation(n => {
    const indent = '  '.repeat(depth);
    const isHit = n <= 1 || n in fibStore.cache;

    process.stdout.write(
      `${indent}→ fib(${n})${isHit ? ' [BASE/CACHE HIT]' : ''}\n`,
    );

    depth++;
    const res = originalFib(n);
    depth--;

    process.stdout.write(`${indent}← fib(${n}) = ${res}\n`);
    return res;
  });

  setSpy = jest.spyOn(fibStore, 'cache', 'set');
});

afterEach(() => {
  const entries = setSpy.mock.calls.map(([[n, val]]) => ({
    n,
    memoizedValue: val,
  }));

  if (entries.length > 0) {
    console.table(entries);
  }
  console.log('Final Memo Store:', fibStore.cache);

  jest.restoreAllMocks();
  fibStore._memo = {};
});

describe('fibonacci (recursive)', () => {
  it('should return the fib num 0 when 0 is input', () => {
    expect(mathOps.fib(0)).toBe(0);
  });

  it('should return the fib num 1 when 1 is input', () => {
    expect(mathOps.fib(1)).toBe(1);
  });

  it('should return the fib num 1 when 2 is input', () => {
    expect(mathOps.fib(2)).toBe(1);
  });

  it('should return the fib num 2 when 3 is input', () => {
    expect(mathOps.fib(3)).toBe(2);
  });

  it('should return the fib num 3 when 4 is input', () => {
    expect(mathOps.fib(4)).toBe(3);
  });

  it('should return the fib num 5 when 5 is input', () => {
    expect(mathOps.fib(5)).toBe(5);
  });
});

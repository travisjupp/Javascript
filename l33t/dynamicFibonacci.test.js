import util from 'node:util';
import {style} from '../styles.js';
import { fib } from './dynamicFibonacci.js';
util.inspect.defaultOptions.depth = null; // show full objects

// suppress jests tracing console logs
import console from 'console';
const jestConsole = console;

beforeEach(() => {
  global.console = console;
  console.log(style.testStylesBefore(expect));
});

afterEach(() => {
  global.console = jestConsole;
  console.log(style.testStylesAfter());
});


describe('fibonacci (dynamic)', () => {
  it('should return the fib num 0 when 0 is input', () => {
    expect(fib(0)).toBe(0);
  });

  it('should return the fib num 1 when 1 is input', () => {
    expect(fib(1)).toBe(1);
  });

  it('should return the fib num 1 when 2 is input', () => {
    expect(fib(2)).toBe(1);
  });

  it('should return the fib num 2 when 3 is input', () => {
    expect(fib(3)).toBe(2);
  });

  it('should return the fib num 3 when 4 is input', () => {
    expect(fib(4)).toBe(3);
  });

  it('should return the fib num 5 when 5 is input', () => {
    expect(fib(5)).toBe(5);
  });
});



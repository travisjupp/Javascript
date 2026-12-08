import {jest} from '@jest/globals';
import util from 'node:util';
import {style} from './styles.js';
util.inspect.defaultOptions.depth = null; // show full objects

// suppress jests tracing console logs
import console from 'console';
const jestConsole = console;

import { minCoinsDP } from './coinChange-dynamic.js';

beforeEach(() => {
  global.console = console;
  console.log(style.testStylesBefore(expect));
});

afterEach(() => {
  global.console = jestConsole;
  console.log(style.testStylesAfter());
});


describe('coinChange-dynamic', () => {
  it('should return 2 (20c) coins as the min number of coins', () => {
    const res = minCoinsDP(15);
    expect(res).toBe(2);
  });

  it('should return 2 (20c) coins as the min number of coins', () => {
    const res = minCoinsDP(40);
    expect(res).toBe(2);
  });
});



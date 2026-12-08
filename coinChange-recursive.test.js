import util from 'node:util';
import {style} from './styles.js';
util.inspect.defaultOptions.depth = null; // show full objects

// suppress jests tracing console logs
import console from 'console';
const jestConsole = console;

import { coins } from './coinChange-recursive.js';

beforeEach(() => {
  global.console = console;
  console.log(style.testStylesBefore(expect));
});

afterEach(() => {
  global.console = jestConsole;
  console.log(style.testStylesAfter());
});


describe('coinChange-recursive', () => {
  it('should return 2 (20c) coins as the min number of coins', () => {
    const twentyCentCoin = 3; // Idx of the 20c coins
    const res = coins(twentyCentCoin, 40);
    expect(res).toBe(2);
  });

  it('should return 35 pennies as the min number of coins', () => {
    const penny = 0; // Idx of the pennies
    const res = coins(penny, 35);
    expect(res).toBe(35);
  });

});




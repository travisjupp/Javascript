// import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {jest} from '@jest/globals';
import util from 'node:util';
import {style} from './styles.js';
util.inspect.defaultOptions.depth = null; // show full objects
// util.inspect.defaultOptions.depth = 0; // show truncated objects
// util.inspect.defaultOptions.compact = true; // dont break objects to new lines
// util.inspect.defaultOptions.compact = false; // break objects to new lines

// suppress jests tracing console logs
import console from 'console';
const jestConsole = console;
import rle from './runLengthEncode.js';

beforeEach(() => {
  global.console = console;
  console.log(style.testStylesBefore(expect));
});

afterEach(() => {
  global.console = jestConsole;
  console.log(style.testStylesAfter());
});

describe('runLengthEncode', () => {
  it('should store single occurrence of consecutive data', () => {
    const received = rle('aaaabbbcca');
    const expected = [['a',4],['b',3],['c',2],['a',1]];
    expect(received)
      .toStrictEqual(expected);
    console.log(received);
  });

});


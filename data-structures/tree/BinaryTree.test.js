// import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {jest} from '@jest/globals';
import util from 'node:util';
import {style} from '../../styles.js';
util.inspect.defaultOptions.depth = null; // show full objects
// util.inspect.defaultOptions.depth = 0; // show truncated objects
// util.inspect.defaultOptions.compact = true; // dont break objects to new lines
util.inspect.defaultOptions.compact = false; // break objects to new lines

// suppress jests tracing console logs
import console from 'console';
const jestConsole = console;
import BinaryTree from './BinaryTree.js';

const createBinaryTree = (size) => {
  const bt = new BinaryTree(0);
  for (let node = 1; node <= size; node++) {
    bt.insert(node);
  }
  return bt;
}

beforeEach(() => {
  global.console = console;
  console.log(style.testStylesBefore(expect));
});

afterEach(() => {
  global.console = jestConsole;
  console.log(style.testStylesAfter());
});

describe('binaryTree', () => {
  it('should create a binary tree', () => {
    console.log(createBinaryTree(3));
  });

});


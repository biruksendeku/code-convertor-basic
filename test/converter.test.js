import assert from 'node:assert/strict';
import test from 'node:test';
import { convertCode } from '../lib/converter.js';

test('converts common JavaScript statements to Python', () => {
  const input = 'const greeting = "hello";\nconsole.log(greeting);\n// say hello';
  const expected = 'greeting = "hello"\nprint(greeting)\n# say hello';

  assert.equal(convertCode(input, 'javascript', 'python'), expected);
});

test('converts common Python statements to JavaScript', () => {
  const input = 'greeting = "hello"\nprint(greeting)\n# say hello';
  const expected = 'let greeting = "hello";\nconsole.log(greeting);\n// say hello';

  assert.equal(convertCode(input, 'python', 'javascript'), expected);
});

test('preserves blank lines and unsupported statements', () => {
  const input = 'if (ready) {\n\n  run();\n}';

  assert.equal(convertCode(input, 'javascript', 'python'), input);
});

test('returns code unchanged when source and target are the same', () => {
  assert.equal(convertCode('print("hello")', 'python', 'python'), 'print("hello")');
});

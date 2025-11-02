// test.js
// Test file for index.js to verify the add() function

const assert = require('assert');
const add = require('./index');

try {
  // Test cases
  assert.strictEqual(add(2, 3), 5);
  assert.strictEqual(add(-1, 1), 0);
  assert.strictEqual(add(10, 20), 30);

  console.log("✅ All tests passed successfully!");
} catch (error) {
  console.error("❌ Test failed!", error.message);
  process.exit(1); // Exit with error code if test fails
}

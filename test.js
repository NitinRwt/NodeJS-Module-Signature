// To run this test file:
// 1. Save the file above as `merge-module.js`
// 2. Save this file as `test.js` in the same directory.
// 3. Run `node test.js` in your terminal.

const { mergeTimeRanges } = require('./merge-module.js');

console.log('--- Example 1 ---');
const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold1 = 200;
console.log('Input Ranges:', ranges1);
console.log('Threshold:', threshold1);
console.log('Expected Output:', '[[1000, 2000], [2500, 4100], [8000, 9500]]');
console.log('Actual Output:', JSON.stringify(mergeTimeRanges(ranges1, threshold1)));
console.log('\n');


console.log('--- Example 2 ---');
const ranges2 = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold2 = 4;
console.log('Input Ranges:', ranges2);
console.log('Threshold:', threshold2);
console.log('Expected Output:', '[[0, 10], [15, 20], [25, 30]]');
console.log('Actual Output:', JSON.stringify(mergeTimeRanges(ranges2, threshold2)));
console.log('\n');


console.log('--- Example 3 ---');
const ranges3 = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];
const threshold3 = 3;
console.log('Input Ranges:', ranges3);
console.log('Threshold:', threshold3);
console.log('Expected Output:', '[[0, 35]]');
console.log('Actual Output:', JSON.stringify(mergeTimeRanges(ranges3, threshold3)));
console.log('\n');

console.log('--- Additional Test: Empty Input ---');
const ranges4 = [];
const threshold4 = 100;
console.log('Input Ranges:', ranges4);
console.log('Threshold:', threshold4);
console.log('Expected Output:', '[]');
console.log('Actual Output:', JSON.stringify(mergeTimeRanges(ranges4, threshold4)));
console.log('\n');

console.log('--- Additional Test: Overlap with no gap ---');
const ranges5 = [
  [0, 10],
  [10, 20], // Ranges are touching
  [20, 30]
];
const threshold5 = 0; // No threshold, but they should still merge
console.log('Input Ranges:', ranges5);
console.log('Threshold:', threshold5);
console.log('Expected Output:', '[[0, 30]]');
console.log('Actual Output:', JSON.stringify(mergeTimeRanges(ranges5, threshold5)));
console.log('\n');

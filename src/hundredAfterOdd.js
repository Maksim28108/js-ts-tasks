/**
 * Write a function which inside given array of numbers puts a number `100` after each odd number.
 * @param {Object} arr
 * @returns {Object}
 */
module.exports.hundredAfterOdd = function hundredAfterOdd(arr) {
  const result = [];
  for (const num of arr) {
    result.push(num);
    if (Math.abs(num) % 2 === 1) {
      result.push(100);
    }
  }
  return result;
};

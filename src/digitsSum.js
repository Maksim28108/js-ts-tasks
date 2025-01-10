/**
 * Given number n (-1000000 <= n <= 1000000). Create a function that counts sum of all digits
 * @param {number} n - number
 * @returns {number}
 */
module.exports.digitsSum = function digitsSum(n) {
  return String(Math.abs(n))
    .split('')
    .map(Number)
    .reduce((sum, digit) => sum + digit, 0);
};

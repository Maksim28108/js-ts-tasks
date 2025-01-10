/**
 * Write a function which inside given array of numbers puts a number `100` after each odd number.
 * @param {Object} arr
 * @returns {Object}
 */
module.exports.hundredAfterOdd = function hundredAfterOdd(arr) {
  const result = [];
  for (const num of arr) {
    // Добавляем текущее число
    result.push(num);
    // Если число нечётное (в том числе -1, -5 и т.д.), вставляем 100
    if (Math.abs(num) % 2 === 1) {
      result.push(100);
    }
  }
  return result;
};

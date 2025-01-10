/**
 * Find a sum of two numbers
 * @param {number|string} firstNumber
 * @param {number|string} secondNumber
 * @returns {number}
 */
module.exports.sumTwoNumbers = function sumTwoNumbers(firstNumber, secondNumber) {
  const parseNumber = value =>
    parseFloat(
      String(value)
        .replace(/[^0-9.\-]/g, '')
        .trim()
    );
  const parsedFirst = parseNumber(firstNumber);
  const parsedSecond = parseNumber(secondNumber);

  return parsedFirst + parsedSecond;
};

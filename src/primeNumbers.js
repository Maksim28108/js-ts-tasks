/**
 * Write a function which returns a function that returns array of prime numbers between two specified numbers (included)
 * @param {number} highestNumber - a highest possible number
 * @returns {function}
 */
module.exports.primeNumbers = function primeNumbers(highestNumber) {
  const isPrime = new Array(highestNumber + 1).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (let i = 2; i * i <= highestNumber; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= highestNumber; j += i) {
        isPrime[j] = false;
      }
    }
  }

  return function (min, max) {
    const result = [];
    for (let num = min; num <= max; num++) {
      if (num >= 2 && num <= highestNumber && isPrime[num]) {
        result.push(num);
      }
    }
    return result;
  };
};

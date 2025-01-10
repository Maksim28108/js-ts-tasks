/**
 * Write a script that finds the maximal sequence of equal elements in an array. If there are more than one, return the first.
 * @param {Object} arr
 * @returns {Object}
 */
module.exports.getMaximalSequence = function getMaximalSequence(arr) {
  if (!arr || arr.length === 0) {
    return [];
  }

  let maxStart = 0;
  let maxLen = 1;

  let currentStart = 0;
  let currentLen = 1;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) {
      currentLen++;
    } else {
      if (currentLen > maxLen) {
        maxLen = currentLen;
        maxStart = currentStart;
      }

      currentLen = 1;
      currentStart = i;
    }
  }

  if (currentLen > maxLen) {
    maxLen = currentLen;
    maxStart = currentStart;
  }

  return arr.slice(maxStart, maxStart + maxLen);
};

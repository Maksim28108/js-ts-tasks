/**
 * Find a sum in a range of consecutive numbers
 * @param {number|string} start
 * @param {number|string} end
 * @returns {number}
 */
module.exports.sumInRange = function sumInRange(start, end) {
  start = Number(start);
  end = Number(end);

  if (isNaN(start) || isNaN(end)) {
    throw new Error('Both start and end must be valid numbers or numeric strings.');
  }

  if (start > end) {
    [start, end] = [end, start];
  }

  const n = end - start + 1;
  return (n * (start + end)) / 2;
};

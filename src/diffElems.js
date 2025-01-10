/**
 * Write a function which inside given array of numbers counts amount of different elements.
 * @param {Object} arr
 * @returns {number}
 */
module.exports.diffElems = function diffElems(arr) {
  // Превращаем массив в Set — он хранит только уникальные значения
  const unique = new Set(arr);
  // Размер Set и есть количество уникальных чисел
  return unique.size;
};

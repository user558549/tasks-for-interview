function countOccurrences<T>(arr: T[]) {
  const obj = arr.reduce((acc, item) => {
    if (item in acc) {
      acc[item]++;
    } else {
      acc[item] = 1;
    }
    return acc;
  }, {});
  return obj;
}

console.log(countOccurrences(["a", "b", "a", "c", "b", "a"]));
// { a: 3, b: 2, c: 1 }

console.log(countOccurrences([1, 1, 2, 3, 3, 3]));
// { "1": 2, "2": 1, "3": 3 }

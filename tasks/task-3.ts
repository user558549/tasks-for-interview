function unique<T>(arr: T[]): T[] {
  const unique = new Set(arr);

  return [...unique];
}

// const result = unique([1, 2, 2, 3, 1, 4]); // [1, 2, 3, 4]
// const result1 = unique(["a", "b", "a", "c"]); // ["a", "b", "c"]

// console.log(result);
// console.log(result1);

function unique2<T>(arr: T[]): T[] {
  const obj = {};

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] in obj) {
      continue;
    } else {
      obj[arr[i]] = arr[i];
    }
  }

  return Object.values(obj);
}

const result3 = unique2([1, 2, 2, 3, 1, 4]); // [1, 2, 3, 4]

const result4 = unique2(["a", "b", "a", "c"]); // ["a", "b", "c"]

console.log(result3);
console.log(result4);

const names = {
  fizz: "Fizz",
  buzz: "Buzz",
  fizzBuzz: "FizzBuzz",
};

function fizzBuzz(n: number): string[] {
  const returnedArray: string[] = [];

  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0) {
      returnedArray.push(names.fizz);
      continue;
    }

    if (i % 5 === 0) {
      returnedArray.push(names.buzz);
      continue;
    }

    if (i % 3 === 0 && i % 5 === 0) {
      returnedArray.push(names.fizzBuzz);
      continue;
    }

    returnedArray.push(String(i));
  }

  return returnedArray;
}

const result = fizzBuzz(5);

console.log(result);

//Напишите функцию sumDigits(n: number): number, которая возвращает сумму всех цифр числа. Работает и с отрицательными числами (знак игнорируется).

function sumDigits<T>(arg: T): T {
  const arrayArg = String(arg).split("");

  const resultSum = arrayArg.reduce((acc, item) => {
    const localItem = Number(item);

    if (Number.isNaN(localItem)) return acc;

    if (typeof localItem === "number") {
      return (acc += localItem);
    }
  }, 0);

  return resultSum;
}

console.log(sumDigits(1234)); // 10
console.log(sumDigits(-905)); // 14
console.log(sumDigits(0)); // 0

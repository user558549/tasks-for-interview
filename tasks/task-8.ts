//Напишите функцию delay(ms: number): Promise<void>, которая возвращает промис, резолвящийся через ms миллисекунд. Затем напишите runInSequence(delays: number[]): Promise<void>, которая последовательно (не параллельно!) ждёт каждую задержку и в конце резолвится.

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runInSequence(delays: number[]) {
  const [delay1, delay2, delay3] = delays;

  await delay(delay1);

  console.log("сработал 1");

  await delay(delay2);

  console.log("сработал 2");

  return await delay(delay3);
}

const result = async () => {
  await runInSequence([1000, 500, 2000]);
  console.log("Завершилась");
};

result();
// ждёт 1с, потом 0.5с, потом 2с — итого ~3.5с)

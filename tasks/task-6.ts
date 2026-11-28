// Напишите функцию reverseWords(str: string): string, которая переворачивает порядок слов в строке (слова разделены пробелами), но не переворачивает сами буквы. Лишние пробелы схлопываются в один.

function reverseWords(str: string): string {
  const array = str.trim().split(" ").reverse();

  const filtredArray = array.filter((item) => item != "");

  return filtredArray.join(" ");
}

reverseWords("hello world"); // "world hello"
reverseWords("  a   b  c "); // "c b a"
reverseWords(""); // ""

console.log(reverseWords("hello world"));
console.log(reverseWords("  a   b  c "));
console.log(reverseWords(""));

// решил с подсказкой! не мог сообразить как

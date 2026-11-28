function isPalindrome(str: string): boolean {
  const pallindrome = str.split(" ").join("").toLowerCase();

  const newPallindrome = pallindrome.split("").reverse().join("");

  const strlowerCase = str.toLowerCase().split(" ").join("");

  if (strlowerCase === newPallindrome) {
    return true;
  }
  return false;
}

const result = isPalindrome("А роза упала на лапу Азора");
const result2 = isPalindrome("Hello");

console.log(result);
console.log(result2);

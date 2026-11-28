const users = [
  { name: "Alice", age: 25, city: "Moscow" },
  { name: "Bob", age: 30, city: "SPb" },
  { name: "Charlie", age: 25, city: "Moscow" },
  { name: "Dave", age: 30, city: "SPb" },
];

function groupBy<T, K extends keyof T>(arr: T[], key: K) {
  const users = arr.reduce((acc, item) => {
    if (item[key] in acc) {
      acc[item[key]].push(item);
    } else {
      acc[item[key]] = [item];
    }

    return acc;
  }, {});
  return users;
}

const result = groupBy(users, "city");

console.log(result);

// Array Iteration Methods and Template Literals

// 1. forEach()

const numbers = [10, 20, 30, 40];

numbers.forEach((number, index, array) => {
  console.log(`Index: ${index}, Value: ${number}`);
});

// forEach() executes a callback for every element.
// It does not return a new array.
// Its return value is always undefined.

const forEachResult = numbers.forEach((number) => {
  return number * 2;
});

console.log(forEachResult); // undefined

// 2. some()

const ages = [12, 17, 21, 25];

const hasAdult = ages.some((age) => {
  return age >= 18;
});

console.log(hasAdult); // true

// some() returns true if at least one element
// satisfies the condition.
// It stops when the first matching element is found.

const hasNegativeNumber = numbers.some((number) => {
  return number < 0;
});

console.log(hasNegativeNumber); // false

// 3. every()

const scores = [18, 19, 16, 20];

const allPassed = scores.every((score) => {
  return score >= 10;
});

console.log(allPassed); // true

// every() returns true only if all elements
// satisfy the condition.
// It stops when the first non-matching element is found.

const allAdults = ages.every((age) => {
  return age >= 18;
});

console.log(allAdults); // false

// 4. filter()

const products = [
  { name: "Laptop", price: 1200 },
  { name: "Mouse", price: 30 },
  { name: "Keyboard", price: 80 },
  { name: "Monitor", price: 400 },
];

const expensiveProducts = products.filter((product) => {
  return product.price > 100;
});

console.log(expensiveProducts);

// Output:
// [
//   { name: "Laptop", price: 1200 },
//   { name: "Monitor", price: 400 }
// ]

// filter() creates a new array containing
// all elements that satisfy the condition.
// The original array is not directly modified.

const emptyResult = products.filter((product) => {
  return product.price > 5000;
});

console.log(emptyResult); // []

// 5. map()

const prices = [100, 200, 300, 400];

const discountedPrices = prices.map((price) => {
  return price * 0.9;
});

console.log(discountedPrices);

// Output: [90, 180, 270, 360]

// map() creates a new array by transforming
// every element of the original array.
// The resulting array has the same length.

const doubledNumbers = numbers.map((number) => {
  return number * 2;
});

console.log(doubledNumbers); // [20, 40, 60, 80]

// Transforming objects with map()

const users = [
  { firstName: "Elman", lastName: "Mahdavian" },
  { firstName: "John", lastName: "Smith" },
  { firstName: "Sarah", lastName: "Brown" },
];

const fullNames = users.map((user) => {
  return `${user.firstName} ${user.lastName}`;
});

console.log(fullNames);

// Output:
// [
//   "Elman Mahdavian",
//   "John Smith",
//   "Sarah Brown"
// ]

// 6. Comparing Array Methods

const values = [5, 10, 15, 20];

// forEach(): Executes a callback for each element.
values.forEach((value) => {
  console.log(value);
});

// some(): Checks whether at least one element matches.
console.log(values.some((value) => value > 15)); // true

// every(): Checks whether all elements match.
console.log(values.every((value) => value > 0)); // true

// filter(): Returns a new array of matching elements.
console.log(values.filter((value) => value > 10)); // [15, 20]

// map(): Returns a new array of transformed elements.
console.log(values.map((value) => value * 2)); // [10, 20, 30, 40]

// 7. Method Chaining

const studentScores = [8, 12, 15, 9, 18, 20];

const successfulScores = studentScores
  .filter((score) => score >= 10)
  .map((score) => score + 1);

console.log(successfulScores);

// Output: [13, 16, 19, 21]

// First, filter() selects scores greater than or equal to 10.
// Then, map() increases each selected score by 1.

// 8. Template Literals

const firstName = "Elman";
const age = 19;

// String interpolation
const introduction = `My name is ${firstName} and I am ${age} years old.`;

console.log(introduction);

// Expressions inside Template Literals

const a = 10;
const b = 20;

console.log(`The sum is ${a + b}.`); // The sum is 30.

// Multiline Strings

const message = `Hello!
Welcome to JavaScript.
Keep learning and practising.`;

console.log(message);

// Calling Functions inside Template Literals

function multiply(x, y) {
  return x * y;
}

console.log(`The result is ${multiply(5, 4)}.`);

// Output: The result is 20.

// 9. Practical Example

const students = [
  { name: "Elman", score: 18 },
  { name: "John", score: 9 },
  { name: "Sarah", score: 15 },
  { name: "David", score: 7 },
];

// Select students who passed.
const passedStudents = students.filter((student) => {
  return student.score >= 10;
});

// Create a message for each successful student.
const studentMessages = passedStudents.map((student) => {
  return `${student.name} passed with a score of ${student.score}.`;
});

// Print each message.
studentMessages.forEach((message) => {
  console.log(message);
});

// Check whether at least one student scored 20.
const hasPerfectScore = students.some((student) => {
  return student.score === 20;
});

console.log(`Is there a perfect score? ${hasPerfectScore}`);

// Check whether all students passed.
const everyonePassed = students.every((student) => {
  return student.score >= 10;
});

console.log(`Did everyone pass? ${everyonePassed}`);

// Written by Elman.

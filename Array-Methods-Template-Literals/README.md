# JavaScript Array Iteration Methods and Template Literals

## 1. Introduction

JavaScript provides several built-in array methods that make it easier to iterate over arrays, check conditions, filter elements, and transform data.

In this section, we will explore:

- `forEach()`
- `some()`
- `every()`
- `filter()`
- `map()`
- Method Chaining
- Template Literals

---

## 2. forEach()

The `forEach()` method executes a provided callback function once for each element in an array.

### Syntax

```javascript
array.forEach((element, index, array) => {
  // Code to execute
});
```

### Example

```javascript
const numbers = [10, 20, 30];

numbers.forEach((number, index) => {
  console.log(`Index: ${index}, Value: ${number}`);
});
```

### Important Notes

- Executes a callback for every array element.
- Does not create or return a new array.
- Its return value is always `undefined`.
- The callback receives three arguments:
  - `element`: Current element.
  - `index`: Current element's index.
  - `array`: The original array.

---

## 3. some()

The `some()` method checks whether at least one element in an array satisfies a specified condition.

### Syntax

```javascript
array.some((element) => {
  return condition;
});
```

### Example

```javascript
const ages = [12, 17, 21, 25];

const hasAdult = ages.some((age) => {
  return age >= 18;
});

console.log(hasAdult); // true
```

### Important Notes

- Returns a Boolean value (`true` or `false`).
- Returns `true` if at least one element satisfies the condition.
- Returns `false` if no elements satisfy the condition.
- Stops execution when the first matching element is found.

---

## 4. every()

The `every()` method checks whether all elements in an array satisfy a specified condition.

### Syntax

```javascript
array.every((element) => {
  return condition;
});
```

### Example

```javascript
const scores = [18, 19, 16, 20];

const allPassed = scores.every((score) => {
  return score >= 10;
});

console.log(allPassed); // true
```

### Important Notes

- Returns a Boolean value.
- Returns `true` only if all elements satisfy the condition.
- Returns `false` if at least one element does not satisfy the condition.
- Stops execution when the first non-matching element is found.

---

## 5. filter()

The `filter()` method creates a new array containing all elements that satisfy a specified condition.

### Syntax

```javascript
const newArray = array.filter((element) => {
  return condition;
});
```

### Example

```javascript
const numbers = [5, 10, 15, 20, 25];

const filteredNumbers = numbers.filter((number) => {
  return number > 10;
});

console.log(filteredNumbers); // [15, 20, 25]
```

### Working with Objects

```javascript
const products = [
  { name: "Laptop", price: 1200 },
  { name: "Mouse", price: 30 },
  { name: "Keyboard", price: 80 },
];

const expensiveProducts = products.filter((product) => {
  return product.price > 100;
});

console.log(expensiveProducts);
```

### Important Notes

- Returns a new array.
- Keeps only elements that satisfy the condition.
- The original array is not directly modified.
- If no elements match, it returns an empty array (`[]`).
- The resulting array can contain fewer elements than the original.

---

## 6. map()

The `map()` method creates a new array by applying a callback function to every element of the original array.

### Syntax

```javascript
const newArray = array.map((element) => {
  return transformedElement;
});
```

### Example

```javascript
const numbers = [10, 20, 30];

const doubledNumbers = numbers.map((number) => {
  return number * 2;
});

console.log(doubledNumbers); // [20, 40, 60]
```

### Transforming Objects

```javascript
const users = [
  { firstName: "Elman", lastName: "Mahdavian" },
  { firstName: "John", lastName: "Smith" },
];

const fullNames = users.map((user) => {
  return `${user.firstName} ${user.lastName}`;
});

console.log(fullNames);
```

### Important Notes

- Returns a new array.
- Transforms every element of the original array.
- The resulting array has the same length as the original array.
- The original array is not directly modified.
- Use `map()` when you want to transform data rather than simply iterate over it.

---

## 7. Comparing Array Methods

| Method      | Purpose                                     | Return Value |
| ----------- | ------------------------------------------- | ------------ |
| `forEach()` | Executes a callback for every element       | `undefined`  |
| `some()`    | Checks whether at least one element matches | Boolean      |
| `every()`   | Checks whether all elements match           | Boolean      |
| `filter()`  | Selects matching elements                   | New Array    |
| `map()`     | Transforms every element                    | New Array    |

### Choosing the Right Method

- Use `forEach()` when you want to perform an operation for every element.
- Use `some()` when you want to know whether at least one element matches a condition.
- Use `every()` when you want to verify that all elements match a condition.
- Use `filter()` when you want to select specific elements.
- Use `map()` when you want to transform every element.

---

## 8. Method Chaining

Method chaining allows us to call multiple array methods consecutively.

The result of one method can be passed directly to the next method.

### Example

```javascript
const scores = [8, 12, 15, 9, 18, 20];

const successfulScores = scores
  .filter((score) => score >= 10)
  .map((score) => score + 1);

console.log(successfulScores); // [13, 16, 19, 21]
```

### Explanation

1. `filter()` selects scores greater than or equal to 10.
2. `map()` increases each selected score by 1.
3. The final result is a new array.

Method chaining makes code cleaner and easier to read when multiple transformations are required.

---

## 9. Template Literals

Template Literals provide a convenient way to create strings in JavaScript.

They use backticks (`` ` ``) instead of single or double quotation marks.

### Basic Syntax

```javascript
const message = `Hello, World!`;

console.log(message);
```

### 9.1. String Interpolation

String interpolation allows variables to be inserted directly into a string using `${}`.

```javascript
const firstName = "Elman";
const age = 19;

const introduction = `My name is ${firstName} and I am ${age} years old.`;

console.log(introduction);
```

### 9.2. Expressions Inside Template Literals

JavaScript expressions can be evaluated inside `${}`.

```javascript
const a = 10;
const b = 20;

console.log(`The sum is ${a + b}.`);

// Output: The sum is 30.
```

### 9.3. Multiline Strings

Template Literals allow strings to span multiple lines without using special newline characters.

```javascript
const message = `Hello!
Welcome to JavaScript.
Keep learning and practising.`;

console.log(message);
```

### 9.4. Function Calls Inside Template Literals

Functions can also be called inside `${}`.

```javascript
function multiply(x, y) {
  return x * y;
}

console.log(`The result is ${multiply(5, 4)}.`);

// Output: The result is 20.
```

### Important Notes

- Template Literals use backticks.
- Variables and expressions are inserted using `${}`.
- They support multiline strings.
- They can contain JavaScript expressions and function calls.
- They make dynamic string creation easier and more readable.

---

## 10. Final Summary

In this section, we learned how to work with array iteration methods and Template Literals.

Key takeaways:

- `forEach()` executes a callback for every element.
- `some()` checks whether at least one element matches a condition.
- `every()` checks whether all elements match a condition.
- `filter()` creates a new array containing matching elements.
- `map()` creates a new array containing transformed elements.
- Method chaining combines multiple array operations.
- Template Literals simplify string interpolation and multiline strings.

## Understanding these concepts is important for writing cleaner, more readable, and more efficient JavaScript code.

Written by Elman.

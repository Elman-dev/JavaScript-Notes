# JavaScript - Hoisting and Copying

In this topic, we explore five important JavaScript concepts:

- Variable Hoisting
- Function Hoisting
- Undeclared Variable
- Shallow Copy
- Deep Copy

These concepts help us understand variable and function declarations, variable access, and how objects and arrays are copied.

---

# 1. Variable Hoisting

In JavaScript, variable declarations are processed before code execution. This behaviour is known as **Hoisting**.

However, `var`, `let`, and `const` behave differently.

### var

`var` declarations are hoisted to the beginning of their Function Scope or Global Scope and are initialized with `undefined`.

```javascript
console.log(username);

var username = "Elman";

// Output:
// undefined
```

The code above behaves approximately like this:

```javascript
var username;

console.log(username);

username = "Elman";
```

### let and const

`let` and `const` declarations are also hoisted, but they cannot be accessed before their declarations are evaluated.

This period is called the **Temporal Dead Zone (TDZ)**.

```javascript
console.log(username);

let username = "Elman";
```

The code above throws a `ReferenceError`.

The same behaviour applies to `const`:

```javascript
console.log(language);

const language = "JavaScript";
```

### Comparison

| Feature                         | var               | let          | const        |
| ------------------------------- | ----------------- | ------------ | ------------ |
| Hoisted                         | Yes               | Yes          | Yes          |
| Initial value before assignment | undefined         | Inaccessible | Inaccessible |
| TDZ                             | No                | Yes          | Yes          |
| Scope                           | Function / Global | Block        | Block        |

An important point is that `let` and `const` are hoisted, but remain in the TDZ until initialization.

---

# 2. Function Hoisting

Different function declaration styles behave differently during Hoisting.

### Function Declaration

With Function Declaration, the entire function declaration is available before code execution.

Therefore, we can call the function before its definition.

```javascript
sayHello();

function sayHello() {
  console.log("Hello!");
}

// Output:
// Hello!
```

### Function Expression

With Function Expression, the function is assigned to a variable.

The variable is hoisted, but the function cannot be accessed before the variable is initialized.

```javascript
sayHello();

const sayHello = function () {
  console.log("Hello!");
};
```

The code above throws a `ReferenceError`.

### Arrow Function

Arrow Functions are commonly assigned to variables using Function Expression syntax.

Therefore, they behave similarly to Function Expressions regarding Hoisting.

```javascript
sayHello();

const sayHello = () => {
  console.log("Hello!");
};
```

This code also throws a `ReferenceError`.

### Comparison

| Function Type        | Can Be Called Before Definition? |
| -------------------- | -------------------------------- |
| Function Declaration | Yes                              |
| Function Expression  | No                               |
| Arrow Function       | No                               |

---

# 3. Undeclared Variable

An Undeclared Variable is a variable that has not been declared using `var`, `let`, or `const`.

For example:

```javascript
console.log(username);
```

If `username` is not available, the code above throws a `ReferenceError`.

### Using typeof

In JavaScript, using `typeof` to check an undeclared variable does not throw an error.

```javascript
console.log(typeof unknownVariable);

// Output:
// undefined
```

However, directly accessing the same variable throws an error.

```javascript
console.log(unknownVariable);

// ReferenceError
```

### Assigning an Undeclared Variable

In Strict Mode, assigning a value to an undeclared variable throws a `ReferenceError`.

```javascript
"use strict";

username = "Elman";

// ReferenceError
```

An important distinction is that a declared variable with the value `undefined` is not an undeclared variable.

```javascript
let username;

console.log(username);

// Output:
// undefined
```

In this example, the variable is declared but has not been assigned a value.

---

# 4. Shallow Copy

A Shallow Copy copies only the first level of an Object or Array.

If the original structure contains nested Objects or Arrays, those nested structures may still be shared between the original and copied versions.

### Using the Spread Operator

One common way to create a Shallow Copy is by using the Spread Operator.

```javascript
const originalUser = {
  name: "Elman",
  skills: {
    frontend: "JavaScript",
  },
};

const copiedUser = { ...originalUser };
```

A new Object is created in this example.

Changing a top-level property does not affect the original Object:

```javascript
copiedUser.name = "Matt";

console.log(originalUser.name);
// Elman
```

However, changing a nested property affects the original Object as well:

```javascript
copiedUser.skills.frontend = "TypeScript";

console.log(originalUser.skills.frontend);
// TypeScript
```

This happens because the nested `skills` Object is shared between both versions.

### Using Object.assign()

Another way to create a Shallow Copy is by using `Object.assign()`.

```javascript
const original = {
  name: "Elman",
  details: {
    age: 19,
  },
};

const copied = Object.assign({}, original);
```

This method also creates a Shallow Copy, so nested References may still be shared.

---

# 5. Deep Copy

A Deep Copy creates independent copies of both the top-level properties and nested Objects or Arrays.

Therefore, changing nested structures in the copied version does not affect the original.

### Using structuredClone()

One suitable way to create a Deep Copy in modern JavaScript environments is by using `structuredClone()`.

```javascript
const original = {
  name: "Elman",
  skills: {
    frontend: "JavaScript",
  },
  hobbies: ["Programming", "Music"],
};

const copied = structuredClone(original);
```

Nested structures are now independent.

```javascript
copied.skills.frontend = "TypeScript";
copied.hobbies.push("Reading");

console.log(original.skills.frontend);
// JavaScript

console.log(original.hobbies);
// ["Programming", "Music"]
```

Changes to the copied version do not affect the original.

### structuredClone() Limitations

`structuredClone()` supports many common JavaScript data types, but it does not support every possible data type or special structure.

For example, Functions cannot be cloned using this method.

---

# 6. JSON Method

Another method sometimes used for Deep Copy combines:

- `JSON.stringify()`
- `JSON.parse()`

```javascript
const original = {
  name: "Elman",
  skills: {
    frontend: "JavaScript",
  },
};

const copied = JSON.parse(JSON.stringify(original));
```

This method works for some simple Objects, but it has limitations.

For example:

- `undefined` values in Objects are removed.
- Functions are not preserved.
- Symbols are not preserved.
- Some data types, such as Date, do not retain their original type.
- Circular References cause an error.

Therefore, this method is not a complete general-purpose replacement for Deep Copy.

---

# 7. Shallow Copy vs Deep Copy

| Feature                             | Shallow Copy | Deep Copy |
| ----------------------------------- | ------------ | --------- |
| Copies top-level properties         | Yes          | Yes       |
| Copies nested structures            | No           | Yes       |
| Shares nested References            | Possible     | No        |
| Fully independent nested structures | No           | Yes       |

### Comparison Example

```javascript
const original = {
  user: {
    name: "Elman",
  },
};

// Shallow Copy
const shallow = { ...original };

// Deep Copy
const deep = structuredClone(original);

shallow.user.name = "Matt";

console.log(original.user.name);
// Matt

console.log(deep.user.name);
// Elman
```

In this example, modifying the Shallow Copy affects the original Object, while the Deep Copy remains independent.

---

# Important Notes

- `var`, `let`, and `const` are all hoisted.
- `var` variables are initialized with `undefined` before assignment.
- `let` and `const` remain in the TDZ before initialization.
- Function Declarations can be called before their definitions.
- Function Expressions and Arrow Functions cannot be called before their variables are initialized.
- Using `typeof` on an undeclared variable does not throw an error.
- Directly accessing an undeclared variable throws a `ReferenceError`.
- Shallow Copy only makes the first level independent.
- The Spread Operator creates a Shallow Copy, not a Deep Copy.
- `Object.assign()` also creates a Shallow Copy.
- Deep Copy creates independent nested structures.
- `structuredClone()` is a suitable method for Deep Copy.
- The JSON method has limitations and does not support every data type.

---

# Summary

In this topic, we learned that Hoisting describes how variable and function declarations are processed before code execution.

We also learned that an undeclared variable is different from a declared variable whose value is `undefined`.

In the Copying section, we explored the main difference between Shallow Copy and Deep Copy:

- Shallow Copy copies only the first level.
- Deep Copy also creates independent copies of nested structures.

---

# Useful Methods

```javascript
typeof unknownVariable;

const shallowCopy = { ...originalObject };

const shallowCopy2 = Object.assign({}, originalObject);

const deepCopy = structuredClone(originalObject);

const jsonCopy = JSON.parse(JSON.stringify(originalObject));
```

---

# Tags

`#JavaScript` `#Hoisting` `#FunctionHoisting` `#UndeclaredVariable` `#ShallowCopy` `#DeepCopy` `#WebDevelopment`

---

Written by Elman Mahdavian.

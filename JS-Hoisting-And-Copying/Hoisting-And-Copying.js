"use strict";

// 1. Variable Hoisting

console.log("\n=== Variable Hoisting ===");

// var is hoisted and initialized with undefined.
console.log(varVariable);

var varVariable = "I am var";

// let and const are hoisted but remain in the TDZ
// until their declarations are evaluated.

try {
  console.log(letVariable);
} catch (error) {
  console.log(error.name);
}

let letVariable = "I am let";

try {
  console.log(constVariable);
} catch (error) {
  console.log(error.name);
}

const constVariable = "I am const";

console.log(varVariable);
console.log(letVariable);
console.log(constVariable);

// 2. Function Hoisting

console.log("\n=== Function Hoisting ===");

// Function Declaration can be called before its definition.
sayHello();

function sayHello() {
  console.log("Hello from Function Declaration!");
}

// Function Expression cannot be called before initialization.

try {
  sayGoodbye();
} catch (error) {
  console.log(error.name);
}

const sayGoodbye = function () {
  console.log("Goodbye from Function Expression!");
};

sayGoodbye();

// Arrow Function behaves similarly to Function Expression.

try {
  sayWelcome();
} catch (error) {
  console.log(error.name);
}

const sayWelcome = () => {
  console.log("Welcome from Arrow Function!");
};

sayWelcome();

// 3. Undeclared Variable

console.log("\n=== Undeclared Variable ===");

// typeof can safely check an undeclared variable.
console.log(typeof unknownVariable);

// Direct access causes ReferenceError.
try {
  console.log(unknownVariable);
} catch (error) {
  console.log(error.name);
}

// Assignment to an undeclared variable in strict mode
// also causes ReferenceError.

try {
  unknownVariable = 100;
} catch (error) {
  console.log(error.name);
}

// 4. Shallow Copy

console.log("\n=== Shallow Copy ===");

const originalUser = {
  name: "Elman",
  role: "Web Developer",
  skills: {
    frontend: "JavaScript",
    backend: "Node.js",
  },
};

// Create a shallow copy using Spread Operator.
const shallowUser = { ...originalUser };

// Change a top-level property.
shallowUser.name = "Matt";

// Change a nested property.
shallowUser.skills.frontend = "TypeScript";

console.log("Original:", originalUser);
console.log("Shallow Copy:", shallowUser);

// The top-level property is independent.
// The nested object is shared between both objects.

// 5. Object.assign() - Shallow Copy

console.log("\n=== Object.assign() ===");

const originalProduct = {
  name: "Laptop",
  details: {
    brand: "Lenovo",
    ram: "32GB",
  },
};

const copiedProduct = Object.assign({}, originalProduct);

copiedProduct.name = "Desktop";
copiedProduct.details.ram = "64GB";

console.log("Original:", originalProduct);
console.log("Copy:", copiedProduct);

// 6. Deep Copy

console.log("\n=== Deep Copy ===");

const originalProfile = {
  name: "Elman",
  skills: {
    frontend: "JavaScript",
    backend: "Node.js",
  },
  hobbies: ["Programming", "Music"],
};

// Create a deep copy.
const deepProfile = structuredClone(originalProfile);

// Modify nested properties.
deepProfile.skills.frontend = "TypeScript";
deepProfile.hobbies.push("Reading");

console.log("Original:", originalProfile);
console.log("Deep Copy:", deepProfile);

// Nested structures are independent.

// 7. Shallow Copy vs Deep Copy

console.log("\n=== Shallow vs Deep Copy ===");

const originalData = {
  user: {
    name: "Elman",
  },
};

// Shallow Copy
const shallowData = { ...originalData };

// Deep Copy
const deepData = structuredClone(originalData);

// Modify nested values.
shallowData.user.name = "Matt";

console.log("Original after Shallow Copy:", originalData);
console.log("Shallow Copy:", shallowData);
console.log("Deep Copy:", deepData);

// Shallow Copy shares the nested object.
// Deep Copy has an independent nested object.

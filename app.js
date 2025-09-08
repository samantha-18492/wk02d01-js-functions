// testing connection
console.log("Hello world!"); // Hello world

// create function
function sayHello() {
  console.log("Hello world!");
}

//invoke
sayHello(); // Hello world

function argumentFunction(argument1, argument2) {
  console.log(argument1, argument2);
}

argumentFunction(); // undefined undefined

// create new function
function sayHelloTo(userName) {
  console.log("Hello " + userName + "!");
}

sayHelloTo("Bob"); // Hello Bob!
sayHelloTo("Sam"); // Hello Sam!

// create a new  function with a varied greeting
function greet(greeting, userName) {
  console.log(greeting + " " + userName + "!");
}

greet("Good morning", "Bob"); // Good morning Bob!
greet("Ayup", "Sam"); // Ayup Sam!

function add(a, b) {
  return a + b;
}

// use the return value inside the function to return the result of the function to the callsite
const result = add(1, 5);
console.log("The result is", result); // The result is 6

// set up a multiply calculation that returns the result
function multiply(a, b) {
  return a * b;
}

const multiplicationResult = multiply(3, 4);
console.log(multiplicationResult); // 12

// set up a subtract calculation that returns the result
function subtract(a, b) {
  return a - b;
}

const subtractionResult = subtract(4, 3);
console.log(subtractionResult); // 1

// set up a divide calculation that returns the result
function divide(a, b) {
  return a / b;
}

const divisionResult = divide(10, 2);
console.log(divisionResult); // 5

// set up a calculate that returns the result
function calculate(a, b, operator) {
  if (operator === "+") {
    return add(a, b);
  } else if (operator === "-") {
    return subtract(a, b);
  } else if (operator === "*") {
    return multiply(a, b);
  } else if (operator === "/") {
    return divide(a, b);
  }
}

const calculationResult = calculate(10, 2, "*");
console.log(calculationResult); // 20
// the above example changes based on the operator that you select. e.g. changing * to - will result in a console log of 8 as 10 - 2 = 8

// we can simplify the above calculate function using the switch statement. this gives us the same outcome but the code is easier to read
function switchCalculate(a, b, operator) {
  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
  }
}

const switchCalculationResult = switchCalculate(10, 2, "*");
console.log(switchCalculationResult); // 20
console.log("The result is", switchCalculationResult); // The result is 20

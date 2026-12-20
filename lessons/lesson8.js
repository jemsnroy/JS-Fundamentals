//Declarative Functions:
greet("Jemish");
function greet(name) {
    console.log("Hello, " + name + "!");
}
greet("John");

// Function Expression:
//greetExpression("Jemish"); // This will throw an error because function expressions are not hoisted
var greetExpression = function(name) {
    console.log("Hello, " + name + "!");
};
greetExpression("John");


// Arrow Function:
//greetArrow("Jemish"); // This will throw an error because arrow functions are not hoisted.
var greetArrow = (name) => {
    console.log("Hello, " + name + "!");
};
greetArrow("John");


// Function with Arguments:
function greetWithAge(name, age) {
    console.log("Hello, " + name + "! You are " + age + " years old.");
}
greetWithAge("Jemish", 25);
greetWithAge("John", 30);

// Function with return:
function greetWithReturn(name) {
    return "Hello, " + name + "!";
}
console.log(greetWithReturn("John"));   

import { printAge } from "./helpers/printHelper.js";
printAge(25);
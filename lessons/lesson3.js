//Objects and Arrays:

// Example of an object:

var customer = {
    firstname: "John",
    lastname: "Doe"
}

// Accessing object properties:
//dot notation to access properties of an object
console.log(customer.firstname); // Output: John
console.log(customer["lastname"]);  // Output: Doe

// Example of an array:
var fruits = ["Apple", "Banana", "Cherry"];

console.log(fruits.toString()); // Output: ["Apple", "Banana", "Cherry"]

// Accessing array elements:
//index notation or bracket notation to access elements of an array
console.log(fruits[0]); // Output: Apple
console.log(fruits[1]); // Output: Banana
console.log(fruits[2]); // Output: Cherry

// Adding elements to an array:
fruits.push("Date");
console.log(fruits); // Output: ["Apple", "Banana", "Cherry", "Date"]

// Removing elements from an array:
fruits.pop();
console.log(fruits); // Output: ["Apple", "Banana", "Cherry"]

// Example of a nested object:
var person = {
    name: "Alice",
    address: {
        street: "123 Main St",
        city: "Wonderland"
    }
};

// Accessing nested object properties:
console.log(person.address.street); // Output: 123 Main St
console.log(person.address.city);   // Output: Wonderland

// Example of an array of objects:
var employees = [
    { name: "Bob", role: "Developer" },
    { name: "Carol", role: "Designer" }
];

// Accessing elements in an array of objects:
console.log(employees[0].name); // Output: Bob
console.log(employees[1].role); // Output: Designer

// Adding a new employee to the array:
employees.push({ name: "Dave", role: "Manager" });
console.log(employees); // Output: [{ name: "Bob", role: "Developer" }, { name: "Carol", role: "Designer" }, { name: "Dave", role: "Manager" }]

// Removing the last employee from the array:
employees.pop();
console.log(employees); // Output: [{ name: "Bob", role: "Developer" }, { name: "Carol", role: "Designer" }]
//Loops:

// for loop:
for (var i = 0; i < 5; i++) {
    console.log(i);
}   

// while loop:
var j = 0;
while (j < 5) {
    console.log(j);
    j++;
}

// do-while loop:
var k = 0;
do {
    console.log(k);
    k++;
} while (k < 5);

// for...in loop:
var person = {name: "John", age: 30, city: "New York"};
for (var key in person) {
    console.log(key + ": " + person[key]);
}

// for...of loop:
var numbers = [1, 2, 3, 4, 5];
for (var num of numbers) {
    console.log(num);
}

numbers.forEach(number =>{console.log(number)});

// break and continue statements:
for (var i = 0; i < 5; i++) {
    if (i === 3) {
        break;
    }
    console.log(i);
}   
for (var i = 0; i < 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}   
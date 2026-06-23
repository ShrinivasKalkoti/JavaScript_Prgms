let age = 18;
if (age >= 18) {
    console.log("Eligible for vote");
}
else {
    console.log("Not eligible for vote");
}

let num = 10;
if (num > 0) {
    console.log(num + " is positive");
}
else {
    console.log(num + " is negative");
}

num = -5;
if (num > 0) {
    console.log(num + " is positive");
}
else if (num < 0) {
    console.log(num + " is negative");
}
else {
    console.log(num + " is zero");
}

let marks = 50;
if (marks >= 40) {
    if (marks >= 80) {
        console.log("Distinction");
    }
    console.log("Pass");
}

/*marks = 90;
switch(marks) {
    case (marks >= 85 && marks <= 100): console.log("A=Excellent");
                                        break;
    case (marks >= 60 && marks <= 85): console.log("B=");
                                        break;                            
}*/

let year = 3;
switch(year) {
    case 11:
    case 12:
    case 1:
    case 2: console.log("Winter");
            break;
    case 3:
    case 4:
    case 5:console.log("Summer");
            break;
    case 6:
    case 7:
    case 8:
    case 9:console.log("Rainy");
            break;
    default: console.log("Invalid input");
}

//Looping constructs
//for
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

//while
console.log("While Loop");
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}
//do while
let PIN = 5678;
do {
    console.log("Enter the PIN");
} while (PIN == 1234);

//foreach
let numbers = [1, 2, 3, 4, 5];
numbers.forEach(function(numbers) {
    console.log(`square of ${numbers} is ${numbers * numbers}`);
});

//flow control statements
//break
for (let i = 1; i <= 5; i++) {
    if (i == 3) break;
    console.log(i);
}

for (let i = 1; i <= 5; i++) {
    if (i == 3) continue;
    console.log(i);
}

//for-of loop
let fruits = ["Apple", "Banana", "Mango"];
for (let fruit of fruits) {
    console.log(fruits);
}

//for-in loop
let student = {name: "John",age: 22, grade:"A"};
for (let key in student) {
    console.log(key + " is " + student[key]);
}
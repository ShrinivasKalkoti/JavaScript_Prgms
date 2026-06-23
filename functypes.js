//functional declaration
function greet() {
    console.log("Hello everyone from Functional Declaration");
}
greet();

//functional expression
let greet1 = function() {
    console.log("Hello everyone from functional expression");
}
greet1();

//Arrow function
let greet2 = () => console.log("Hello everyone from arrow function");
greet2();

//IIFE - Immediately invoked functional expression
(function() {
    console.log("Hello Everyone from IIFE!");
})();

//function to add 3 numbers
//functional declaration
function add() {
    let a = 20;
    let b = 10;
    let c = 30;
    let res = a + b + c;
    console.log(res);
}
add();

//functional expression
let add1 = function() {
    let a = 40;
    let b = 30;
    let c = 50;
    let res = a + b + c;
    console.log(res);
}
add1()

//Arrow function
let add2 = (a, b, c) => console.log(a + b + c);
add2(10,20,30);

//IIFE - Immediately invoked functional expression
(function() {
    let a = 100;
    let b = 90;
    let c = 80;
    console.log(a + b + c);
})();
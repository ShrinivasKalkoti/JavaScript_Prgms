function add() {
    let num1 = 12;
    let num2 = 15;
    let res = num1 + num2;
    console.log(res);
}
add()

function area() {
    let length = 5;
    let breadth = 10;
    let area = length * breadth;
    console.log(area);
}
area()

function peri_rect() {
    let length = 4;
    let breadth = 10;
    let peri = 2 * length + breadth;
    console.log(peri);
}
peri_rect()

//find square of a number
//1. without i/p and o/p
function square() {
    let num = 10;
    let res = num * num
    console.log(res)
}
square();

//2. with i/p and without o/p
function square(num) {
    let res = num * num
    console.log(res)
}
square(4);

//3. with o/p and w/o i/p
function square() {
    let num = 10;
    return num * num;
}
console.log(square());

//4. with i/p and o/p
function square3(num) {
    return num * num;
}
let res = square3(3);
console.log(`The square of number is ${res}`);

//4 Types for finding the types of rectangle
//1. without i/p and o/p
function arearect() {
    let length = 10;
    let breadth = 20;
    let area = length * breadth;
    console.log(area);
}
arearect()
//2. With i/p and without o/p
function arearect2(a, b) {
    let res = a * b;
    console.log(`Area of rectangle is ${res}`);
}
arearect2(20,5);

//3. without i/p and with o/p
function arearect3() {
    let x = 30;
    let y = 10;
    return x * y;
}
console.log(arearect3());

//4. With i/p and o/p
function arearect4(p,q) {
    return p * q;
}
let ans = arearect4(10,4);
console.log(`Area of rectangle is ${ans}`);
//function overloading
function add() {
    console.log(10 + 10);
}
function add(a) {
    console.log(a + 10);
}
function add(a, b) {
    console.log(a + 20);
}
add();
add(10);
add(10, 20);

//Spread operator ... / Rest Operator (ES6)
//... = 0 - n 1D [] numbers =[10, 20, ] num = 30
function add(... numbers) {
    let sum = 0;
    for(let num of numbers) {
        sum = sum + num;
    }
    return sum;
    console.log(`The sum is ${sum}`);
}
console.log(add(10));
console.log(add(10, 30));
console.log(add(10, 30, 40));
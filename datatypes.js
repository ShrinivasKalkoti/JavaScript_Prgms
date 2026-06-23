let a = 10;
console.log(typeof a, a);

a = "GaMANA";
console.log(typeof a, a);
//loosely typed
let b = 3.16;
const pi = 3.14
console.log(typeof b, b);

let str = 'ankit';
console.log(str, typeof str);
console.log("My name is " + str + " age around " + a + ", pi value is " + pi);
console.log("My name is ", str);

//ES6 String Literals '${varname}' = value
console.log('My name is ${str} age around ${a} pi value is ${pi}')

let isvalid = true;
console.log(typeof isvalid, isvalid);

//undefined
let name;
console.log(name)


let z = -10/0;
z = 0/0 //Nan
console.log(z)


//null
let payment = null;
console.log(payment) //null


//bigint
let g = 100n;
console.log(typeof g, g)


//symbol
let x = Symbol("user");
console.log(x)
console.log(typeof x)


//Complex
//Array - []
//index     0  1  2 
let arr = [1, 2, 3];
console.log(arr , arr[1])


//object {key: value}
let person = {
    name: "Alice",
    age: 30
};
console.log(person.name); // Output: Alice value
console.log(Object.keys(person)); // Output: 30 key
console.log(person)//object


//function
function add() {
    c = 3 + 3;
    console.log(c);
}
add()
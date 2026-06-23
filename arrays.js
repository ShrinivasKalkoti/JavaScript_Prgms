let stu_info = [102,'Abhi',8.9,true];
console.log(stu_info)
console.log(stu_info[1])

//Array Constructor
let arr = new Array(1, 2, 3, 4)
console.log(arr)

arr.push(5)
arr.unshift(0)
console.log(arr)
arr.pop()
arr.shift()
console.log(arr)

//splice and slice
let nums = [10, 20, 30, 40, 50];
console.log(nums);

//array.splice(start index, deleteCount, item1, item2, ...)
nums.splice(4, 0, 60, 70, 80);
console.log(nums.splice(2, 3));
nums.splice(2, 1, 100);

let arr1 = nums.slice(3, 5);
console.log(arr1);
console.log(nums);

let fruit = ["apple","mango", "banana", "cherry"];
console.log(fruit.indexOf("mango"));
console.log(fruit.includes("papaya"));
console.log(fruit.sort());
console.log(fruit.reverse());

let fruits = ["apple","banana","cherry"];
let f = fruits.forEach(fruit => console.log(fruit));
console.log(f)
let numbers = [1, 2, 3];
numbers.forEach(i => console.log(`The numbers is ${i * 5}`));

let squared = numbers.map(num => num * num);
console.log(squared);
console.log(numbers);

let evenNumbers = numbers.filter(num => num % 2 == 0);
console.log(evenNumbers);
console.log(numbers);

numbers = [1,2,3,4];
let sum = numbers.reduce((sum,num) => sum + num, 0);
console.log(sum);

let newarr = fruits.concat(fruits);
console.log(newarr);
let narr = newarr.concat(stu_info);
console.log(narr);

let words = ["Hello", "world", 0.899];
let sentence = words.join(" - ");
console.log(sentence);

let fru = ["apple", "banana", "cherry"];
let [first, second, third] = fru;
console.log(first);
console.log(second);
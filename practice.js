function posneg(num) {
    if (num > 0) {
        console.log(num + " is positive");
    }
    else if (num < 0) {
        console.log(num + " is negative");
    }
}

posneg(-4);

//function to accept marks and print grade
function acceptmarks(marks) {
    if (marks >= 90 && marks <= 100) {
        console.log("A");
    }
    else if (marks >= 60 && marks <= 90) {
        console.log("B");
    }
    else if (marks >= 35 && marks <= 60) {
        console.log("C");
    }
    else {
        console.log("D");
    }
}
acceptmarks(40);

//function which will print all numbers from 1 to 50 and if it is divisible by 3 print "Fizz"

function loopnum(numbers) {
    for (let i = 1; i <= numbers; i++) {
        if (i % 3 == 0 && i % 5 == 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 == 0) {
            console.log("Fizz");
        }
        else if (i % 5 == 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }
    }
}
loopnum(50);

//function to find the number and reverse it
function reverse(n) {
    let s = n + " ";
    //split
    let arr = s.split("");
    let revArr = arr.reverse();
    let newStr = revArr.join("");
    let revNum = parseInt(newStr);
    console.log(revNum);
}
reverse(234);

//function to reverse a string
function reverseString(str) {
    let reversed = "";
    for(let i=str.length - 1; i>=0; i--) {
        reversed += str[i];
    }
    console.log(reversed);
}
reverseString("hello");

//function to reverse a number
function reverseNum(n) {
    let rev = 0;
    if (n > 0) {
        let rem = n % 10;
        rev = rev * 10 + rem;
        n = parseInt(n / 10);
    }
    console.log(n);
}
reverseNum(123);
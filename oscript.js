let a = 10;
let b = 5;
document.writeln("Arithmetic operator");
document.writeln("<br>");
document.writeln(a+b);// 15
document.writeln("<br>");
document.writeln(a-b);// 5
document.writeln("<br>");
document.writeln(a*b);// 50
document.writeln("<br>");
document.writeln(a/b);// 2
document.writeln("<br>");
document.writeln(a%b);// 0
document.writeln("<br>");
document.writeln(a**b);// 100000
document.writeln("<br>");
let x = 8;
document.writeln(x++); //8.  mem - 9
document.writeln(x);// 9
document.writeln("<br>");
let y = 4;
document.writeln(y--);// 4
document.writeln(y);// 3
document.writeln("<br>");
document.writeln("Assignment operators / Shorthand operators");
document.writeln("<br>");
let c = 5;
document.writeln(c);// 5
document.writeln("<br>");
document.writeln(c+=3);//c = c+3; 8
document.writeln("<br>");
document.writeln(c-=3);//c = c-3; 5
document.writeln("<br>");
document.writeln(c*=3);//c = c*3; 15
document.writeln("<br>");
document.writeln(c/=3);//c = c/3; 5
document.writeln("<br>");
document.writeln(c%=3);//c = c%3; 2
document.writeln("<br>");
document.writeln("Relational operators imp");
document.writeln("<br>");
let m = 5;//number
let n = "5";//string
let o = "3";//string
document.writeln(m==n);// values true
document.writeln("<br>");
document.writeln(m===n);//false - values + datatype - strictly equalto
document.writeln("<br>");
document.writeln(m!=o);// true - values
document.writeln("<br>");
document.writeln(m!==o);//true - values + datatype - strictly not eqval
document.writeln("<br>");
document.writeln(m<o);//false
document.writeln("<br>");
document.writeln(m<=o);//false
document.writeln("<br>");
document.writeln(m>o);//true
document.writeln("<br>");
document.writeln(m>=o);//true
document.writeln("<br>");
document.writeln("bitwise logical operator");
document.writeln("<br>");
let age = 8;
console.log(2 & 3);
console.log(2 | 3);
document.write("Logical operators");
console.log(age > 18 && age < 30);
console.log(age < 18 || age > 30);
document.writeln("Check output on console");
document.writeln("<br>");

document.writeln("Conditional operators");
document.writeln("<br>");
let canVote = (age >= 18) ? "Yes" : "No";
document.writeln(canVote);
document.writeln("<br>");
let num = 16;
let res = (num%2==0) ? "Even" : "Odd";
document.writeln(res);

document.writeln("Type Operators");
document.writeln("<br>");
let p = 10;
document.writeln(typeof(p));
document.writeln("<br>");
let q = "Hello";
document.writeln(typeof(q));
document.writeln("<br>");
console.log([1,2,3] instanceof Object);
//* operations in JS:
//~ operations in JS:
//^ operations in JS:

//! Arithmetic
console.log(10 + 10);
console.log(200 - 10);
console.log(20 * 20);
console.log(105 / 10);
console.log(105 % 10);
console.log(10 ** 2);

let a = 10;
let b = a++;
console.log(a);    //output: 11
console.log(b);    //output: 10
console.log(a , b);//output: 11,10  //!important

console.log(a++);  //output: 11
console.log(a);    //output: 12

let c = 10;
console.log(--c);
console.log(c--);
console.log(c);



//! comparison
console.log(20 == "20");  //& It check data only.
console.log(20 === "20"); //& It check data and 'datatype' also.
console.log(20 >= 20);
console.log(20 <= 800);

console.log(10 != "10");    //output: False
console.log(10 != 100);     //output: True

console.log(10 !== "10"); //& It check data and 'datatype' also.
//output: False




//! logical op.
console.log(true || true);
console.log(false && false);
console.log(true || true);

let x = false;
console.log((!x))



//! Concatenation op.

let s1= "java";
let s2= "python";
let s3= "javascript";

console.log(s1 + s2 + s3);



//! type of.

let s = "javascript";
console.log(typeof s);  //output : String

let bb = "false";
console.log(typeof bb); //output : String

let o = {};
console.log(typeof o); //output : object

console.log(true == "true");
//output : false //! Important
//& It check data and 'datatype' also.



//!Assignment op.
var cc = 100;
c += 10;       //c = c + 10
console.log(cc) //output: 110

var cc = 100;
c -= 10;       //c = c - 10
console.log(cc) //output: 90

var cc = 100;
c *= 10;       //c = c * 10
console.log(cc) //output: 1000

var cc = 100;
c /= 10;       //c = c / 10
console.log(cc) //output: 10

var cc = 100;
c %= 9;       //c = c % 9   . 9*11=99 remainder is 1
console.log(cc) //output: 1


//! Ternary op.

let n1 = 80;
let n2 = 90;

let big = n1 > n2 ? n1 : n2 ;
//      condition ? true exp : false expression
console.log(big);

let n3 = 45;
let res = n3 % 2 == 0 ? "even" : "odd";
console.log(res);


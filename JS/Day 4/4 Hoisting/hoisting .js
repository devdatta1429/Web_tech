console.log("javascript");

document.write( "hello world" + "<br/>")
document.writeln("WEB TECHNOLOGY");
document.write("java")

alert("alert popup");

let res = confirm("Are you sure. do you want to continue");
console.log(res);

let age = prompt("Enter your age");
console.log(age);

//!Types of Function
// 1 anonymous Function
// 2 named Function
// 3 Function with Expression
// 4 arrow Function
// 5 anonymous Function
// 6 higher order function (HOF)

//! 1 anonymous function
//function () {}

//! 2 Named Function
function f1 () {
    console.log("Named Function");
}
f1();

//! 3 Function with expression

const x = function () {
    console.log("Function with expression");
    return 200;
};
let r1 = x();
console.log(r1);

//! 4 arrow Function

const arr = () =>
    console.log("Arrow Function")
arr();

let a1 = b => console.log(b)
a1(20);

let a2 = v => v
console.log(a2("js"));

//! 5 higher order function

function f2 (a, b){
    console.log("start");
    // console.log(a);
    // console.log(b);
    // a();
    // b();
}
f2(
    () => console.log("Arrow Function"), function () {console.log("Anonymous Function");}
                            //^      (a,b)
);


//! 6 Nested Function

function x1() {
    var c = 90;
    function x2 (){
        var c = 80;
        console.log(c);
    }
    x2();
}
x1();
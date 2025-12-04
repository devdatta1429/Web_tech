//! lexical scoping/ scope chaining :

var x = 900;

function f1 () {
    var x = 800;

    function f2 (){
        var x = 700;
        console.log(x)
    }
    f2();
}
f1();


//! variable Hoisting :

console.log(a);    //^undefined
//console.log(b);  //^ lexical .js:20 Uncaught ReferenceError: Cannot access 'b' before initialization
//console.log(c);  //^ lexical .js:20 Uncaught ReferenceError: Cannot access 'b' before initialization


var a = 10;
let b = 20;
const c = 30;


//! Function Hoisting
g1()
function g1() {
    var a = 10;
    let b = 20;
    const c = 30;
    console.log(a,b,c);
}

//! arrow Function

xyz(); //^ console Uncaught TypeError: xyz is not a function

var xyz = () => {
    console.log("arrow function")
};
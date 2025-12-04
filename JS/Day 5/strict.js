// "use strict";

a = 10;
console.log(a);
//^ without strict 10
//^ Uncaught ReferenceError: a is not defined

function demo(a, b, b){
    console.log(a,b)
}
demo(20, 30, 40)

//^ without strict 20, 40
//^ Uncaught SyntaxError: Duplicate parameter name not allowed in this context

var let = 10;
console.log(let)

//^ without strict 10
//^ Uncaught SyntaxError: Unexpected strict mode reserved word

function d1(){
    console.log(arguments);
    console.log(arguments[3]);
}
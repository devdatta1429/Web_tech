//! IIFE:

var x = 100; //^------------------------
                                  //^  |
(function(a, b){                  //^  |
    var x = 200;                  //^  |
    console.log(x); // 200        //^  |
    console.log(a, b);            //^  |
    console.log("IIFE")           //^  |
})(10, 20);                       //^  |
                                  //^  |
console.log(x)    //^-------------------

//! CURRYING :

function f1 (a){
    return function (b){
        return function (c){
            return a + b + c
        }
    };
};

let z1= f1(10)(20)(30);
console.log(z1)

// function sum (a,b,c){
//     return a + b + c;
// }
// let res = sum (10, 20, 30);
// console.log(res);

// function sum(a){
//     console.log("1");
//     return function(b) {
//         console.log("2");
//         return function(c) {
//             console.log("3");
//             return a + b + c;
//         };
//     };
// }

// let res1 = sum (10);
// let res2 = res1 (20);
// let res3 = res2 (30);
// console.log(res3);

// let res = sum (10)(20)(30);
// console.log(res)

//! Pure Function :
function pure(x, y){
    let c = x + y;
    return c;
}

console.log(pure(90,100));

// let rew=pure(90,100)
// console.log(rew)

//! impure Function
let i = 0;
function impure(x, y){
    i++
    console.log(i);     //& 1
    return x +  y + i;
    //&   20 + 30 + 1
}
console.log(impure(20, 30))
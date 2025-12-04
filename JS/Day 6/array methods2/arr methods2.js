let arr = [20, 30, 40, 50, 60, 70];

//! find
let res1 = arr.find(function(v, i, arr){
    return v > 30;
});
console.log(res1)

// let p = (a, b, c) => {
//     console.log(a, b, c);
//     return a > 30;
// };

// let res1 = arr.find(p);
// console.log(res1);

//! findIndex
let res2 = arr.findIndex(function(v, i, arr){
    return v > 40;
});
console.log(res2);

//!filter
let res3 = arr.filter((v) => {
    return v > 30
})
console.log(res3);

//!Some
let res4 = arr.some((v, i, arr) => {
    console.log(v, i, arr)
    return v > 40;
    //& 50 3 (6) [20, 30, 40, 50, 60, 70]
    //^ only one element is satisfied the condition
})
console.log(res4); //^ True

//!every
let res5 = arr.every((v, i, arr) => {
    console.log(v, i, arr)
    return v > 20;
    //^ 20 0 (6) [20, 30, 40, 50, 60, 70]
    //^ all element is satisfied the condition
})
console.log(res5); //^ false




let a = [40, 50, 60, 70, 90];
let a2 = [40, 50, 60, 70, 90];

let res6 = a2.filter ((v) => {
    return v > 20 && v != 50
});
console.log(res6)  //^ (4) [40, 60, 70, 90]

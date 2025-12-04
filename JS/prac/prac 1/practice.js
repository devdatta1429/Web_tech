let a1 = [-10, 25, 15, 20, 40, 30, 50 ,35 , 55]

//!1
let res1 = a1.map((v)=> {
    return v**2
})
console.log(res1) //^ (4) [100, 400, 900, 1600]

//! 2
let res2 = a1.filter((v) => {
    return v%2 == 0;
});
console.log("even",res2);

//! 2
let res13 = a1.filter((v) => {
    return v%2 == 1;
});
console.log("odd",res13);

//! 3
let res3 = a1.reduce((pv, cv) => {
    return pv + cv;
})
console.log(res3/a1.length);

//!4
let res4 = a1.find((v) => {
    return v > 20;
})
console.log(res4);

//! 5
let res5 = a1.some((v) => {
    return v < 0;
})
console.log(res5)

//! 6
let res6 = a1.every((v) => {
    return v >= 0;
})
console.log(res6);

//! 7
let res7 = a1.sort((a, b) => {
    return a - b;
})
console.log(res7);

//! 8
let res8 = a1.map((v) => {
    return (v * 9/5 )+ 32 ;
})
console.log(res8)

let a2 = ["apple", "Mango", "banana", "5Pine apple", "Water Melon"]
//! 9
let res9 = a2.map((v) => {
    return v[0];
})
console.log(res9)

//! 10
let res10 = a1.sort((a, b) => {
    return a - b;
})
let res14 = res10[res10.length-2];
// let res14 = res10.slice(-2,-1);
console.log("2nd max value", res14)

// let res15 = res10.slice(1,2);
let res15 = res10[1]
console.log("2nd min value", res15)

//! 11
let res11 = a2.find((v) =>{
    return v.length > 5
})
console.log(res11);

//! 12

let res12 = a1.some((v)=>{
    return v%5==0;
})
console.log(res12)

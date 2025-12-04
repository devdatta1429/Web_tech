//! map():
let a2 = [40, 50, 60, 70, 90];

let res7 = a2.map((v, i, ar) => {
    return v*2
});
console.log(res7);  //^(5) [80, 100, 120, 140, 180]


let a3=["10", "80", "str", "40", "100", "46"];

let res8 = a3.map(function (v) {
    return parseInt(v);
});
console.log(res8) //^ (6) [10, 80, NaN, 40, 100, 46]

res8.splice(2, 1)
console.log(res8) //^ (5) [10, 80, 40, 100, 46]

//! forEach():

//let a2 = [40, 50, 60, 70, 90];
let newAr = [];
a2.forEach((v, i, arr) => {
    let c = v*2;
    newAr.push(c);
});
console.log(newAr);

//! reduce

let ar = [20, 10, 30, 40, 50];

let r1 = ar.reduce((pv , cv) => {
    console.log(pv, cv); //^ 100 + 20 + 10 + 30 + 40 + 50
    return pv + cv;
}, 100);

console.log(r1); //^ 250

//! reduceRight

let r2 = ar.reduceRight((pv , cv) => {
    console.log(pv, cv); //^ 100 + 50 + 40 + 30 + 10 + 20
    return pv + cv;
}, 100);

console.log(r2); //^ 250

//! Sort
let fruits = ["apple", "Mango", "banana", "5Pine apple", "Water Melon"];
fruits.sort();       //^ based on th ASCII value
console.log(fruits); //^ (5) ['5Pine apple', 'Mango', 'Water Melon', 'apple', 'banana']

//! sort numbers

let a1 = [50, 9, 7, 1000, 35, 250];
console.log(a1.sort()); //^(6) [1000, 250, 35, 50, 7, 9]

a1.sort((a, b) => a - b)
console.log(a1); //^ (6) [7, 9, 35, 50, 250, 1000]

a1.sort((a, b) => {
    if (a > b) return 1;
    else if (b > a) return -1;
    return 0;
});

console.log(a1); //^ (6) [7, 9, 35, 50, 250, 1000]
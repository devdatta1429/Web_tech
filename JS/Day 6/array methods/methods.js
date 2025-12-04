let arr = [10, 40, 40, 20, 30, 60, 70, 90, 70, 30];

//!Includes
console.log(arr.includes(40,3));

//!IndexOf
console.log(arr.indexOf(30, 5));

//!lastIndexof
console.log(arr.lastIndexOf(70, 7));

//!slice
console.log(arr.slice(3, 6));

//!slice
console.log(arr.slice(-3));

//!splice
arr.splice(3, 2, 300, 400, 500);
//^      delete count  |
//&   index NO.    \/ \/    \/--- values you have pass
let r2 = arr.splice(5, 0, 20, 30);
console.log(r2);  []
console.log(arr);

arr.reverse();
console.log(arr);

//! Concat

let x = [10, 20];
let y = [30, 40];
let z = [50, 60];

let r1 = x.concat(x, z, y);
console.log(r1);

//!fill
let c = ['js', 'java', 'python', 'react', 'PHP', 'SQL']
c.fill('css', 1, 4);
console.log(c) //^ (6) ['js', 'css', 'css', 'css', 'PHP', 'SQL']

//!flat
let a1 = [10, 20, [30, [50, 100], 40, [50, 30]],[50, 60], 90];
let r3 = a1.flat(Infinity);
console.log(r3);
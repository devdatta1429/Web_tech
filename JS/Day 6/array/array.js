//! Array  Array

let arr = [10, 20, 30, 40, 50, 60]
arr[4] = 800;  //^ (6) [10, 20, 30, 40, 800, 60]
arr[15] = 900; //^ (16) [10, 20, 30, 40, 800, 60, empty × 9, 900]
console.log(arr[9]); //^undefined

delete arr[1];
console.log(arr[1]); //&        \/
console.log(arr)  //^(16) [10, empty, 30, 40, 800, 60, empty × 9, 900]
console.log(typeof arr);  //^ object
console.log(arr[1]);      //^undefined
console.log(arr[8]);      //^undefined
console.log(arr.length);  //^ length of array- 16

let n = { name: "abc"};
let r1 = Array.isArray(n);
console.log(r1) //^ False

let ar1 = [10, 20, 30, 40, 50, 60]
let r2 = Array.isArray(ar1);
console.log(r2) //^ True

var a = [20, "str", [90, 80], function(){console.log("hello World")},
          { name: "abc"}, 10n, true ];

a[3]();   //^ hello World
console.log(a [2] [1]);  //^80

//! How Many ways we can create an array:

// var d1 = new Array(3.56) //^Uncaught RangeError: Invalid array length
// console.log(d1);

var d2 = new Array(10) //& \/ It becomes array length if single value
console.log(d2);       //^(10) [empty × 10]
var d2 = new Array(10,20) //^ (2) [10, 20] Array


var d3 = Array.of(10,20)
console.log(d3);       //^(2) [10, 20]


//! Non-static methods :
let a1 = [10, 20, 30, 40, 50];
let k1 = a1.push("str", 100n, true)
console.log(a1)  //* (8) [10, 20, 30, 40, 50, 'str', 100n, true]
console.log(k1)  //*  8 it give only length



let k2 = a1.unshift(100, 200, 300)
console.log(a1)  //* (11) [100, 200, 300, 10, 20, 30, 40, 50, 'str', 100n, true]
//^                             /\ it add value from 1st side
console.log(k2)  //*  11 it give only length

let k3 = a1.pop();
console.log(a1)  //^ (10) [100, 200, 300, 10, 20, 30, 40, 50, 'str', 100n]
console.log(k3)  //^  true - it returns which value get pop

var k4 = a1.shift();
console.log(a1); //^ (9) [200, 300, 10, 20, 30, 40, 50, 'str', 100n]
console.log(k4)  //^ 100 - it returns which value get pop





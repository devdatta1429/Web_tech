// Class and Constructor
class Student {
    constructor(name, id){
        this.sId = id;
        this.sName = name;
    }
    demo(){
        console.log(this.sName);
    }
}

let s1 = new Student("abc", 100);
console.log(s1);
s1.demo();

let s2 = new Student("xyz", 200);
console.log(s2);
s2.demo();

// Function Constructor
function Employee(name, salary){
    this.name = name;
    this.salary = salary;
}

let e1 = new Employee("tom", 30000);
console.log(e1);

let e2 = new Employee("jerry", 40000);
console.log(e2);

// Rest Parameter
var v1 = (a, ...b) => {
    console.log(a);
    console.log(b);
};
v1(10, 20, 30, 40, 50, 60, 70);

function fun(...input) {
    let sum = 0;
    for (let i of input) {
        sum += i;
    }
    console.log(sum);
}
fun(10, 20, 30, 40, 60, 70);

function fun1(a, b, c, d) {
    console.log(a, b, c, d);
}
let marks = [10, 20, 30, 40];
fun1(...marks);

function fun2(a, b, ...c){
    console.log(a);
    console.log(b);
    console.log(c);
}
fun2(10, 20, 30, 40, 50);

// Spread Operator
let str = "javascript";
console.log(...str);

let a = [10, 20, 30];
let b = [40, 50];
let c = [...a, ...b];
console.log(c);

let emp = { name: "Ali", age: 30 };
let emp2 = { ...emp };
console.log(emp2);

console.log({ ...[10, 20, 30, 40] });
console.log({ ...[10, 20, 30, 40], ...[50, 60] });

let a2 = [10, 20];
let b2 = [30, 40];
let c2 = [...a2, ...b2];
console.log(c2);

let a3 = [10, 20, 30, 40, 50];
let b3 = [60, 70, 80];
let merged = [...a3, ...b3];
console.log(merged);

let mergeArr = [...a, ...b];
console.log(mergeArr);

function sum(...args) {
    console.log(args);
}
sum(10, 20, 30);

// Object Destructuring
console.log(C3); // [20,50,60]
console.log(C3[1]); // 50

let degree = "D.Tech";

let mcubd = {
    name: "abc",
    age: 34,
    skills: "js",
    percentage: 70,
    degree: "B.E"
};

let { percentage, degree: dDegree, ...rest } = mcubd;

console.log(percentage);
console.log(dDegree);
console.log(rest);

// Function Parameters and Object Copying
function f2(a, b, c, d) {
    console.log(a);
    console.log(b);
    console.log(c);
    console.log(d);
}

let a4 = [1, 2, 3];
console.log(a4);

let std = {
    name: "dhoni",
    age: 30,
    skills: ["js", "java"]
};

let copy = { ...std };
console.log(copy);

// Convert Array into Object
console.log({ ...[10, 20, 30, 40] });
console.log({ ...[10, 20, 30, 40], ...[50, 60] });

let dept = "m.Tech";

let number = {
    id: 1,
    name: "dhoni",
    dept
};
console.log(number);

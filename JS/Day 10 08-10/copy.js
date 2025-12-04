// DAY 13 & DAY 14 — Object Copying Techniques in JavaScript

// Primitive type copy
let a = 10;
let b = a;
b = 20;
console.log(a); // 10
console.log(b); // 20

// Reference type copy
const arr = [10, 20];
let br = arr;
br.push(30);
console.log(arr); // [10, 20, 30]

// Primitive reassignment
let x = 10;
let y = x;
y = 20;
console.log(x); // 10
console.log(y); // 20

// Object reference
let std = {
  name: "abc",
  age: 20,
  skills: "SQL",
};

// Constant reassignment error
const aConst = 10;
// aConst = 20; // ❌ Uncaught TypeError: Assignment to constant variable.

// Constant object mutation
const emp = {
  name: "abc",
  age: 20,
};
emp.name = "sachin";
// emp = {}; // ❌ Uncaught TypeError: Assignment to constant variable.

let emp1 = emp;
emp1.name = "xyz"; // Shallow copy

// Shallow copy example
let employee = {
  name: "John",
  age: 23,
  skills: ["JS", "Java"],
  location: {
    place: "QSpiders",
    location: "JSpiders Thane",
  },
  salary: 10000,
};

let copy1 = employee;
copy1.name = "Virat";
copy1.location.location = "QSpiders Thane";
console.log(employee);
console.log(copy1);

// Object.assign() — shallow copy
let copy2 = Object.assign({}, employee);
copy2.name = "Virat";
copy2.location.location = "QSpiders Thane";
console.log(employee);
console.log(copy2);

// Spread operator — shallow copy
let copy3 = { ...employee };
copy3.name = "Virat";
copy3.location.location = "QSpiders Thane";
console.log(employee);
console.log(copy3);

// for...in loop — shallow copy
let copy4 = {};
for (let key in employee) {
  copy4[key] = employee[key];
}
employee.address = { location: "QSpiders Pune" };
console.log(copy4);

// structuredClone() — deep copy
let employeeDeep = {
  name: "Virat",
  address: {
    location: "QSpiders Thane",
  },
};

let copy5 = structuredClone(employeeDeep);
employeeDeep.name = "Virat";
employeeDeep.address.location = "QSpiders Pune";
console.log(copy5);

// JSON methods — deep copy
let copy6 = JSON.stringify(employeeDeep);
let copy7 = JSON.parse(copy6);
employeeDeep.name = "Virat";
employeeDeep.address.location = "QSpiders Pune";
console.log(copy7);

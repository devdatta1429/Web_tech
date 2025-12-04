// App.js

// 🔹 Basic Object
let emp = {
  name: "xyz",
  age: 23,
  skills: ["js", "java", "react"],
  salary: 900,
};

console.log(emp);
console.log(emp.name);

// 🔹 Object Manipulation
// Object.freeze(emp);
// console.log(Object.isFrozen(emp));

// Object.seal(emp);
// console.log(Object.isSealed(emp));

emp.bonus = 200;
emp.age = 11;
delete emp["salary"];

// 🔹 Iterating Over Object
for (let d in emp) {
  console.log(d);         // key
  console.log(emp[d]);    // value
}

let d1 = "name";
console.log(d1);
console.log(emp[d1]);

let key = Object.keys(emp);
console.log(key);

let value = Object.values(emp);
console.log(value);

for (let v of value) {
  console.log(v);
}

let entry = Object.entries(emp);
console.log(entry);

// 🔹 Object.assign()
let o = { name: "pq" };
let c = { id: 3 };
let d = { skills: ["js", "java"], age: 25 };

Object.assign(o, c, d);
console.log(o);


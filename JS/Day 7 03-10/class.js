// App.js

// Object literal
let std = {
  name: "xyz",
  id: 100,
  skills: ["js"],
};

// Employee class
class Employee {
  constructor(name) {
    this.name = name;
  }
}

let e1 = new Employee("xyz");
console.log(e1);

// Student class
class Student {
  constructor(name, id, skills) {
    this.name = name;
    this.id = id;
    this.skills = skills;
  }
}

let s1 = new Student("xyz", 100, ["js"]);
console.log(s1);

let s2 = new Student("abc", 20, ["html"]);
console.log(s2);

// User class with static method
class User {
  constructor(name) {
    this.name = name;
  }

  static show(name) {
    console.log(name);
  }

  // These lines are misplaced and will cause a syntax error if left here
  // console.log("Hi");
  // console.log("Hi method");
}

// Users class with static method
class Users {
  static f1() {
    console.log("f1 method");
  }
}

let u1 = new Users("dhoni");
console.log(u1);
// u1.bonus = 1000;
// console.log(u1.bonus);
u1.demo(); // This will throw an error unless demo() is defined

let u2 = new Users("virat");
console.log(u2);
// u2.bonus = 2000;
// console.log(u2.bonus);
Users.f1();

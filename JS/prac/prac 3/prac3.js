//let a1 = [1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 6, 26]
// let a10 = "python is easy to understand but python is not easy"
// let a1 = a10.split(' ')
// let res1=[]

// for(let i of a1){
//     if (res1.includes(i)==false)
//         res1.push(i);
// }
// console.log(res1)

// let res12=[]
// for (let i = 2; i <= 50; i++) {
//   let prime = true;
//   for (let j = 2; j < i; j++) {
//     if (i % j === 0) {
//       prime = false;
//       break;
//     }
//   }
//   if (prime) res12.push(i);
// }
// console.log(res12)
let c = [10,5,6,7,9,3]
let res12=[]
for (let i of c){
      if (i <2) continue;
      let prime=true;
      for(let j=2; j< i;j++){
        if (i%j == 0){
          prime=false
          break;
        }
      }
      if (prime) res12.push(i);
}
console.log(res12)
// //! 1
// let res1 = a1.filter((v, i, ar) => {
//     return ar.indexOf(v) === i
// })



// console.log(res1)

// //! 2
// let a10 = "python is easy to understand but python is not easy"

// let a2 = a10.split(" ")
// console.log(a1)

// let res2 = a2.filter((v, i, ar) => {
//     return ar.indexOf(v) === i
// })

// console.log(res2)


// //! 3

// //let a10 = "python is easy to understand but python is not easy";

// let count = 0;

// for (let char of a10) {
//     count++;
// }
// console.log(count);


// // for each word
// let a3 = a10.split(" "); // Split the string into words

// for (let word of a3) {
//     let count = 0;
//     for (let char of word) {
//         count++;
//     }
//     console.log(`Word: "${word}", Length: ${count}`);
// }


// //! 4

// let a4 = [1, 'python',2, 3, 'is', 4, 5, 'easy', 6, 26]
// let a15 =[]

// for (let i of a4) {
//     if (typeof i !== 'number' ) {
//         a15.push(i)
//     }
// }
// console.log(a15)

// //! 5

// let a5 = {
//   Name: "John",
//   Id: "EMP001",
//   Job: "Software Engineer",
//   salary: 75000,
//   department: "IT",
//   contact: {
//     email: "john.doe@example.com",
//     phone: "123-4567-890"
//   }
// };
// console.log(a5)

// //* update
// a5.Name = "alex";
// console.log(a5.Name)

// //* delete
// delete a5.Id;
// //delete a5["Id"];
// console.log(a5) //^ {Name: 'alex', Job: 'Software Engineer', salary: 75000, department: 'IT', contact: {…}}

// //* add
// a5.percentage = 90;
// //a5["percentage"] = 90;
// console.log(a5) //^  {Name: 'alex', Job: 'Software Engineer', salary: 75000, percentage : 90, {…}}

// console.log(a5["contact"]["email"])
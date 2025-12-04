// let a1 = [-10, 25, 15, 20, 40, 30, 50 ,35 , 55]

// let a2 = ["apple", "Mango", "banana", "5Pine apple", "Water Melon"]

let a1 = "pineapple";

st = "";
for (let i = a1.length - 1; i >= 0; i--) {
  st = st + a1[i];
}
console.log(st);

// a1.sort((a, b) => {
//     return a - b
// })
// console.log(a1)

//! 1 while
// let s1=[]

// let i = a1.length - 1;
// while (i >= 0){
//     s1.push(a1[i]);
//     i--;
// }
// console.log(s1);

// //! 1 do while

// let s2=[]

// let j = a1.length - 1
// do {
//     s2.push(a1[j])
//     j--;
// } while( j >= 0);

// console.log(s2)

// //! 1 for loop

// let s3 = [];

// for (let k = a1.length - 1; k >= 0; k--) {
//   s3.push(a1[k]);
// }

// console.log(s3);

// st = "";
// for (let i = a1.length - 1; i >= 0; i--) {
//   st = st + a1[i];
// }
// console.log(st);
// //!
// let a100 = "python";

// // Function to check palindrome
// function isPalindrome(str) {
//     let reversedStr = str.split('').reverse().join('');
//     console.log(reversedStr)
//     return str === reversedStr;

// }

// console.log("Is the string a palindrome?", isPalindrome(a100));
// //! 2
// let a3 = "pineapple"

// let rev = a3.split("").reverse().join("")
// let z1 = () => {
//     console.log(rev)
//     return rev == a3;
// }

// console.log(z1());

// //! 3
//let a3 = "pineapple"
// let vowels = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"]
// let count = 0

// for (let i of vowels) {
//     if (a3.includes(i)) {
//         count++;
//     }
// }
// console.log(count)

// //! 4
// let a4 = "is easy and classmate hello world python";
// let a5 = a4.split(" ");
// console.log(a5) //^['is', 'easy', 'and', 'classmate', 'hello', 'world', 'python']

// let a6 = () => {
//     let longword = ""

//     for (let i of a5) {
//     if (i.length > longword.length) {
//         longword = i;
//     }
// }
// return longword;

// }
// console.log(a6())

// //! 5

// let capword = a5.map((v) => {
//     return v.charAt(0).toUpperCase() + v.slice(1);
// })

// console.log(capword)

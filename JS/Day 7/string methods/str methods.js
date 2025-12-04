let s1 = "javascript";

console.log(s1.toUpperCase());  //^ JAVASCRIPT

console.log(s1.slice(0, 4));   //^java
console.log(s1.slice(-5,-1));  //^ crip

console.log(s1.substring(1, 4));     //^ ava
console.log(s1.includes("ipa", 4))   //^ false
console.log(s1.indexOf("ava", 2))    //^ -1
console.log(s1.lastIndexOf("ava"))   //^ 1

console.log(s1.charAt(2));        //^ v
console.log(s1.charCodeAt(2));    //^ 118   //^ it give the ASCII value of 'v'

//! Replace
let s2 = "This is javascript lecture and you can learn javascript"
let r2 = s2.replace("javascript", "java")
console.log(r2)  //^ This is java lecture and you can learn javascript

let r3 = s2.replaceAll("javascript", "java")
console.log(r3)  //^ This is java lecture and you can learn java

//! trim
let s3 = "       Hello World!!      "
console.log(s3.trim());        //^ Hello World!!
console.log(s3.trimStart());   //^ Hello World!!      .
console.log(s3.trimEnd());     //^        Hello World!!

let s4 = "HELLO 1234567 WORLD";
console.log(s4.toLowerCase);   //^ ƒ toLowerCase() { [native code] }

//! concat

let x = "welcome";
let y = "end";
let z = "hello";

console.log(x.concat(y, x, z));  //^ welcomeendwelcomehello

//! split

let s5 = "hello world";
console.log(s5.split("o"));   //^ (3) ['hell', ' w', 'rld']
console.log(s5.split("l"));   //^ (4) ['he', '', 'o wor', 'd']
console.log(s5.split(" "));   //^ (2) ['hello', 'world']
console.log(s5.split(""));    //^ (11) ['h', 'e', 'l', 'l', 'o', ' ', 'w', 'o', 'r', 'l', 'd']

//*  reverse the string ( string has no reverse method)
//& make a array   V       \/  it will reverse the array
let rev = s5.split("").reverse().join("");   //& "join" will add the letters
console.log(rev)     //^ dlrow olleh

//*  reverse the string without reverse method)
let arr = s5.split("");
let rev1 = arr.reduceRight((pv, cv) => {
    return pv + cv;
}, "" );

console.log(rev1)    //^ dlrow olleh
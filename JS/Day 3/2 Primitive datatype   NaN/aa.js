//!NaN :
console.log(20 - "str") //~NaN
let c = 300 / "d"
console.log(c);
console.log(typeof c);

//!  symbol :

let s1 = symbol("NAME");
let s2 = symbol("NAME");
console.log(s1 == s2);

let std = {
    name : "abc",
    id :800,
}

//std ["name"] = "xyz"
std[s1] = "xyz";
std[s2] = "pqr";
console.log(std)

//!typecasting

console.log("20" + "10")
console.log("20" + 10);
console.log("20" + "str")
console.log(true - false)
console.log(NaN == NaN)


console.log('20' + '10')
console.log('20' - '10')
console.log('20' * '10')
console.log('20' / '10')

console.log('20' + '10')
console.log('20' - '10')
console.log('20' * '10')
console.log('20' / '10')
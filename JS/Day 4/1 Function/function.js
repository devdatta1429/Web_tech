//! FUNCTION

function w1(){
    console.log("hello WORld")
    let x= 10;
    console.log(x);
    console.log("END")
}

w1();
w1();

//      parameter declare
function f3( x='js', y='java' ,z ="sql"){
    console.log(z);
    let c = x + y;
    console.log(c);
}
f3(200,300);
f3();
f3("10",20);


let v = 9000;

function f4(){
    let v = 20;
    let p = 900;
    // return v - p ? "true":"false";
    return v < p ? "true":"false";
}

let r1= f4();
console.log(r1);
console.log(typeof f4);

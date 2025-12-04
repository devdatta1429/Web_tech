var a = 100;      //^  Global
let c = 'python'; //^ script
const d = 200;    //^ script

function f2 (x) {
    var a = "js"; //^ local
    let c =  900; //^ local
    const d = 60; //^ local

    //^Global
    function d2 () {
        console.log("inner function");
    }
    d2();
    console.log(a, c, d);
}
f2 ("value");



let v = 0;

{
    var a = 100;   //^Global
    let c = 100;   //^Block
    const d = "js" //^block
}

//! CLosure

function d1() {
    let x = 100;       //^local
    console.log(x);

    function d2 (){    //^local --------
        let y = 200;               //^ |
        console.log(x) //^Closure      |
    }                              //^ |
    d2(); //^---------------------------
}

d1();
function sum(a, b){
    return a + b
}

function sub (a, b){
    if (a > b) return a - b
    return b - a;
}

function multiply (a, b){
    return a * b
}

let arr = [10, 20 , 30, 40 ,50];
let std = {
    name : 'abc',
    id : 123,
};

module.exports = {
    sum,
    sub,
    multiply,
    arr,
    std,
}


export function sum(a, b){
    return a + b
}

export function sub (a, b){
    if (a > b) return a - b
    return b - a;
}

export function multiply (a, b){
    return a * b
}

export let arr = [10, 20 , 30, 40 ,50];
export let std = {
    name : 'abc',
    id : 123,
};

export default sum;

// module.exports = {
//     sum,
//     sub,
//     multiply,
//     arr,
//     std,
// }


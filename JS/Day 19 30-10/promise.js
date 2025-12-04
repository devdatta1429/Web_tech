// //! Promise
// //^  which one you pass 1st is resolved and 2nd is rejected
// //&                   a , b
// let p1= new Promise((resolved,rejected) => {
//     let dataFetching = false;
//     if(dataFetching) resolved([{"a" : 1}, {}, {}]);
//     else rejected("promise rejected")
// });

// console.log(p1);

// p1.then((data) => {
//     console.log(data);
//     //^ task we want to perform if the promise is resolved
//     console.log("resolved")
// })
// .catch((reason) => {
//     console.log(reason);
//     //^ task we want to perform if the promise is rejected
//     console.log("rejected")
// }).finally(() => {
//     console.log(" it will get executed for both resolve and rejected")
// })

let p2 = new Promise( function (a,b) {
    setTimeout (() => {
        console.log("resolved");
        a("promise resolved successfully")
    }, 2000);
    setTimeout (()=>{
        console.log("rejected");
        b("rejected promise");
    },2001)
})

p2.then(
    (data) => {console.log(data)},
    (e) => {console.log(e)}
)
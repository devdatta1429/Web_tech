async function demo() {
    try {
        console.log("hello world");
        let x = 30;   console.log(x);
        const c = 9;  console.log(c);
        c = 1000;
        //console.log(c)
        console.log("end");
        return 100;
    } catch (e) {
    // console.log(e);
      //  console.log("error");
    } finally {
        console.log("finally block");
    }
}

let n1 = demo();
console.log("hello");
//console.log(n1);
n1.then(
    (d) => {
        console.log(d);
    },
    (e) => {
        console.log(e);
        console.log("error");
    }
);


let p1 = Promise.resolve("resolved");
let arr = async () => {
    try {
        console.log("start");
        await p1;
        console.log("end");
        console.log("finished");
        return "promise resolved";
    } catch (e) {
        console.log("error");
    }
}

arr();
console.log("hello world");

//! how to fetch the data from api

async function fetchApiData() {
    try {
        let data = await window.fetch("https://fakestoreapi.com/products");
        let finalData = await data.json();
        console.log(finalData);
    }catch {
        console.log("err");
    }
}
fetchApiData();
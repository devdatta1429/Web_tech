let para = document.getElementsByClassName("demo")
console.log(para);
console.log(Array.isArray(para));

for (let v of para){
    console.log(v);
    v.style.background = "#111";
    v.style.color = "#fff"
    v.style.padding = "20px"
}

let newArr = [...para];
console.log(newArr);

let newAr = Array.from(para);
console.log(newAr);

let span = document.getElementsByTagName("span");
console.log(span)

span[0].innerText = "span content"

let s1 = document.querySelector("#module")
console.log(s1);
s1.innerText = "HELLO WORLD"

let s2 = document.querySelectorAll(".model")
console.log(s2)

s2.forEach((v, i, n) => {
    console.log(v)
})

//[...s2].map((v) =>{
Array.from(s2).map((v) =>{
    console.log(v);
    v.style.background = "red";
    v.style.padding = "10px";
});

let div = document.createElement("div");
//div.innerText = "div Container"
//div.innerText = "<h1>Hello world</h1>"
div.innerHTML = "<h1>Hello world</h1><p>paragraph</p>"

let p = document.createElement("p")
p.innerHTML = "para"

let s3 = document.querySelector(".s3");
//s3.appendChild(div);
s3.append(div, p)
console.log(s3)

console.log(div)
//#q1)
// let a1=document.querySelector('.button1')
// a1.onclick=(e)=>{
//     let a2 = document.querySelector('body')
//     a2.style.background='red';
// }

//#q2)
// let a3=document.createElement('p')
// a3.innerText='ai is future'
// document.querySelector("body").append(a3)

// let a4=document.querySelector('button');
// a4.onclick=(e)=>{
//     a3.style.color='red'
// }

//q3)
// let a5=document.querySelector('.button1');
// let a6=document.querySelector("div");
// a5.onclick=(e)=>{
//     a6.setAttribute("hidden",null)
// }

//q4)
// let a7=document.querySelector('#yes');
// let a8=document.querySelector('#no');
// let a9=document.querySelector('p');

// let size=20;
// a7.onclick=(e)=>{
//  a9.style.fontSize=`${++size}px`;
// };

// a8.onclick=(e)=>{
//  a9.style.fontSize=`${--size}px`
// };

//Q5)
// let a10 =document.querySelector("img")

// a10.onmouseover=(e)=> {
//     a10.style.height = "250px";
// }
// a10.onmouseout= (e)=>{
//     a10.style.height="200px"
// }




//q6) count
let i = 0

let a11=document.createElement("p")
a11.innerHTML= `count : ${i}`

let a12=document.createElement("button")
a12.innerHTML= "plus +"
a12.onclick=(e) =>{
    a11.innerHTML= `count : ${i++}`
}

let a13=document.createElement("button")
a13.innerHTML = "minus"
a13.onclick= (e) => {
    a11.innerHTML=`count : ${i--}`
}

let a14=document.createElement("button")
a14.innerHTML = "reset"
a14.onclick =(e) =>{
    i = 0
    a11.innerHTML = `count : ${i}`
}

document.querySelector("body").append(a11,a12,a13,a14)
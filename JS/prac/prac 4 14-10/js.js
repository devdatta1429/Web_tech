// q1)
// let a1=document.querySelector("#container1");
// setTimeout(() => {
//     a1.innerText = "hello world";
// }, 2000);

// q2)
// let a2=document.querySelectorAll('li');

// for(let i of a2){
//     console.log(i.innerHTML);
// }

// q3)
// let a3=document.querySelector("body")
// a3.innerHTML='<div>div container</div>'

//q4)

// let ul = document.createElement("ul");

// for (let i = 1; i <= 5; i++) {
//   let li = document.createElement("li");
//   li.innerHTML = "list item " + i;
//   ul.appendChild(li);
// }
// document.getElementById("container2").appendChild(ul);

//q5)
// let a7 = document.querySelectorAll("p");
// a7.forEach((v)=>{
//    v.style.color='blue'
// })

//q6)
// let s2 = document.createElement("div");
// s2.innerHTML = "<i><b> div container </b></i>";
// document.getElementById("s3").appendChild(s2);

//q7
let images = ["../media/image1.jpg",
    "../media/image2.jpg",
    "../media/image3.jpg",
   ]; // Array of image URLs
let index = 0;

let imgElement = document.getElementById("slideshow");

setInterval(() => {
  // Change the src attribute to the next image
  imgElement.setAttribute("src", images[index]);

  // Move to next image
  index++;
  if (index >= images.length) {
    index = 0; // Loop back to the first image
  }
}, 2000); // 2000ms = 2 seconds

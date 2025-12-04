let h1= document.querySelector(".head");
h1.setAttribute("title","HYPER TEXT MARKUP LANGUAGE")
h1.setAttribute("id","heading_content")

let audio= document.querySelector("audio");
//! attribute.js:8 Uncaught TypeError: Failed to execute 
//! 'setAttribute' on 'Element': 2 arguments required, but only 1 present.

audio.setAttribute("controls","null");
audio.setAttribute("controls","");

let srcvalue = audio.getAttribute("src")
console.log(srcvalue)  //^./patrick.mp3

audio.removeAttribute("id");

console.log(audio.hasAttribute("src"));
console.log(audio.hasAttribute("id"));

let s1 = document.querySelector("span")
console.log(s1);

// s1.head = "head";
// s1.title = "span container";
// s1.className = "demo";
// s1.style.background = "red";

// s1.className = "active"
//s1.setAttribute("class","focus");

//! ClassList:
// s1.classList.add("s1", "demo", "active", "focus");
// s1.classList.remove("focus","active");

//console.log(s1.classList.contains("focus"));

s1.classList.replace("link", "visited")
let r1 = s1.classList.toggle("focus")
console.log(r1)

let container = document.querySelector(".container");

window.setTimeout(function(){
    container.style.background = "green"
},2000);

window.setInterval(() => {
    let test = container.classList.toggle("color");
    if (test) container.style.background = "pink";
    else container.style.background ="none"
},1000);
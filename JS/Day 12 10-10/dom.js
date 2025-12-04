console.log(window);
console.log(window.document);
console.log(window.document.URL);
console.log(window.document.location.href);
console.log(document.location.port)
console.log(document.location.protocol)
console.log(document.location.host);
console.log(document.links)
console.log(document.images)
console.log(document.body);

let h1 = document.getElementById("head");
//console.log(h1);

let para = document.getElementById("para");
//console.log(para);

setTimeout(() =>{
    h1.style.background = "green";
    h1.style.color = "#fff";
    para.innerText =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. In eius sunt fuga suscipit magnam quaerat fugiat mollitia recusandae soluta exercitationem.";

    para.style.background = "#111";
    para.style.color = "#fff"
},4000 );
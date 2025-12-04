let div = document.querySelector(".container");

div.onclick = (event)=>{
    //console.log(event); //^PointerEvent
    //console.log("hello world")
    //window.alert("alert popup")
    div.style.background = "red"
}

div.addEventListener("click", function(e){
    //console.log(e);
    //e.target.style.background = "red"
    this.style.background ="pink"
})

function handleClick(event) {
    console.log(event);
    div.style.background = "skyblue"
}

div.addEventListener("mouseover", (e) =>{
    console.log(e);
    e.target.style.background = "red"
})
div.onmouseout = function (a) {
    console.log(a);
    a.target.style.background = "none"
}
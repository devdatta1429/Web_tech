console.log(window);
//^ Window {window: Window, self: Window, document: document, name: '', location: Location, …}

console.log(this);
console.log(window == this) //True
// window.alert("alert Popup");

var a = 900;
let b = 80;

console.log(window.a); //*900
console.log(window.b); //* Undefined

function f1 (){
    var b = "javascript";
    console.log(b);          //*javascript
    console.log(window.b);  //*undefined
    console.log(this.b)     //*undefined
}
f1();
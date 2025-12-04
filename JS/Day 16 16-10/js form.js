const textArea = document.querySelector("message");
console.log(textArea);

textArea.onkeyup = function (event) {
    console.log("event");
    console.log(event);
    console.log(event.target.value);
    console.log(textArea.value);
};

textArea.addEventListener("keydown", (e) => {
    console.log(e);
});

textArea.addEventListener("keypress", (e) => {
    console.log(e);
});

//! form :

let form = document.querySelector(".form-control");

let userInput = document.getElementById("username");
let passInput = document.getElementById("password");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    console.log(userInput.value);
    console.log(passInput.value);
});

form.onsubmit = function (e) {
    e.preventDefault();
    const data = new FormData(form);
    console.log(data);
    const finalData = Object.fromEntries(data);
    console.log(finalData);

    let skillsData = data.getAll("skills");
    let finalSkills = skillsData.join(",");
    console.log(finalSkills);
};

let percentage = document.querySelector("#percentage");
let span = document.querySelector(".display");

percentage.onchange = (e) => {
    span.innerHTML = e.target.value;
};

const textArea = document.getElementById("message");
console.log(textArea);

textArea.onkeyup = function (event) {
    console.log("keyup");
    console.log(event);
    console.log(event.target.value);
    console.log(textArea.value);
};

textArea.addEventListener("keydown", (e) => {
    console.log(e);
});

textArea.addEventListener("keypress", (e) => {
    console.log(e);
});


// //! Promise static methods

// let p1= Promise.resolve("resolved")
// console.log(p1);

// let p2 = Promise.reject("rejected")
// console.log(p2);

// p2.then(
//     (value) => {
//         console.log(value)
//     }
// ).catch(
// (reason) => {
//     console.log(reason)
// });


//! ho to fetch the data from the json file

// let data = window.fetch("./data.json");
// console.log(data);

// let sub = document.querySelector(".sub");

// data.then((d) => {
//         //  console.log(d)
//         let final = d.json();
//         console.log(final);
//         final.then((value) => {
//             //^ code to execute after the fetching the data
//             console.log(value);
//             for(let v of value.users){
//                 let {name, id} = v;
//                 console.log(name , id);
//                 sub.innerHTML +=`<h4>name : ${name}</h4>
//                 <h2>id : ${id}</h2> `;
//             }
//         },((e) => {
//             //^ code to handle the error
//             return e}))
//     }
//     ).catch((e) => {
//         return e
//     }
// )

//! ho to fetch the data from the api:
let d = window.fetch("https://fakestoreapi.com/products");
let tbody = document.querySelector("tbody");

d.then((data) => {
    // console.log(value);
    let p = data.json();


    p.then((value)=>{
        // console.log(value);
        //^ code to execute after fetching the data
        for (let v of value) {
            let {id, title, description, image, price} =v;
            tbody.innerHTML +=`
            <tr>
                <td>${id}</td>;
                <td>
                    <img src=${image} alt=${id}/>
                </td>;
                <td>${title}</td>;
                <td>${description}</td>;
                <td>${price}</td>;
            </tr>`
        }
    }).catch((e) => {
        return e
    })

}).catch((e) => {
    return e
});

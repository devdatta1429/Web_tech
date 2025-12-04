let std = {
    name : 'abc',
    id : 123,
    skills:['js', 'java'],
    percent: 80,
}

let str = JSON.stringify(std)
console.log(str);   //^ {"name":"abc","id":123,"skills":["js","java"],"percent":80}
console.log(typeof str);

let parse = JSON.parse(str); //^ convert json.stringify object to parse
console.log(parse);  //^ {name: 'abc', id: 123, skills: Array(2), percent: 80}
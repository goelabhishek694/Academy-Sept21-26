// const student = {
//     name : "Aarav",
//     introduce: function(person){
//         console.log(`Hi, i am ${person.name}`);
//     }
// }

// student.introduce(student);

// const teacher = {
//     name : "Meera",
//     introduce: student.introduce
// }

// teacher.introduce(teacher);


// "this" keyword 
//how the function has been called

// object.method(); this refers to the object immediately before the dot

// const student = {
//     name : "Aarav",
//     introduce: function(){
//         console.log(`Hi, i am ${this.name}`);
//     }
// }

// student.introduce();

// const teacher = {
//     name : "Meera",
//     introduce: student.introduce
// }

// teacher.introduce();

// use cases of "this" keyword 

// 1. reusability -> same method different callers 
// 2. constructor function

// const obj = {
//     key: value 
// }

function Student(name){
    this.name = name;
}

const a = new Student("Rahul")
const b = new Student("Abhay")
const c = new Student("Tejashree")

console.log(a);
console.log(b);
console.log(c);

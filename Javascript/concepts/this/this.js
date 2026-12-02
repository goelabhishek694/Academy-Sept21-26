// const student = {
//     name: "Vikash",
//     introduce: function(person){
//         console.log("Hi i am "+ person.name);
//     }
// }

// student.introduce(student);

// const teacher = {
//     name: "Abhishek",
//     introduce: student.introduce
// }
// //which obj is making call , which object's data should be used 
// teacher.introduce(teacher);

//this -> refers to the object via which function has been invoked.

// object.method() -> this refers to the object immediately before the dot


// const student = {
//     name: "Vikash",
//     introduce: function(){
//         console.log("Hi i am "+ this.name);
//     }
// }

// student.introduce(); //this -> student

// const teacher = {
//     name: "Abhishek",
//     introduce: student.introduce
// }

// teacher.introduce();//this -> teacher

// 1. a single method can be resued infinte times. 
// 2. Constructor Function/Classes 

// {} 
//we can create a 100 student objects by using new keywordinstead of manualy creating 100 student objects. 
// this pattern is called constructor function 

// function Student(name, subject){
//     this.name = name;
//     this.subject = subject;
// }

// const s1 = new Student("Reshma", "Science"); //-> {} -> this points to this empty object {} -> 
// const s2 = new Student("Vikash", "Maths");
// const s3 = new Student("Annu", "Economics");

// console.log(s1);
// console.log(s2);
// console.log(s3);

// 3. Event Handlers

// <button id="btn">
//     <span>Click me</span>
// </button>

//if we click on the span element

// button.addEventListener("click", function(e){
//     console.log(this); // button
//     console.log(e.target); // span
//     console.log(e.currentTarget); //button
// });

// 4. borrowing methods

// 5. chaining methods

// const counter = {
//     count: 0,
//     increment(){
//         this.count++;
//         return this;
//     }
// }

// //this points to counter object.
// counter.increment().increment().increment().increment();
// console.log(counter.count);

//function invocation ways

// 1. Normal (plain) function invocation: Calling a function directly, fn(), no object attached.
// 2. Method invocation: Calling a function as a property of an object, obj.fn(). The foundation of OOP in JS.
// 3. Constructor invocation: Calling a function with new, like new Person(). Worth understanding properly.

// function Person(name){
//     this.name = name;
// }

// const person1 = new Person("Rabinson"); // const obj = {} , link new object's internal Prototype to Person.prototype.
// console.log(person1.name);
// call, apply,bind -> explicitly allow to control a function's this . 
// arrow function -> they dont have their own this , they borrow their parent's
// browser vs nodejs 
// strict mode vs non-strict mode


// <------------Behaviour of this on NodeJS in non strict mode ---------------------->

// console.log("Scenario1");
// console.log(this); //at the top level this keyword is empty becaise it points to current module's export object
// console.log(global);


// console.log("Scenario 2");
// function fnGlobal() {
//   console.log(this); // when a function is called with no owning object, in non strict mode js falls back to it's runtime's global object. 
// }
// fnGlobal();


// console.log("Scenario 3");
// var obj = {
//   fn: function() {
//     console.log(this);
//   }
// };
// obj.fn(); //this points to obj

// console.log("Scenario 4");
// var obj2 = {
//   fn: function() {
//     console.log(this);
//     var nestedFn = function() {
//       console.log(this); //this -> global
//     };
//     nestedFn();
//   }
// };

// obj2.fn(); //this -> obj2

// <------------Behaviour of this in Browser in non strict mode ---------------------->

// console.log("Scenario 1");
// console.log(this); // this points to window object

// console.log("Scenario 2");
// function exampleFunction() {
//   console.log(this); // this points to window
// }
// exampleFunction();

// console.log("Scenario 3");
// var obj = {
//   prop: "I am a property",
//   show: function() {
//     console.log(this.prop); //this points to obj
//   }
// };
// obj.show();


// console.log("Scenario 4");
// var obj2 = {
//   prop: "I am a property",
//   show: function() {
//     function inner() {
//       console.log(this.prop); //ud
//     }
//     inner(); //this -> window
//   }
// };
// obj2.show(); //this -> obj2


// var car = {
//   brand: "Tesla",
//   describe: function() {
//     function inner() {
//       console.log(this.brand); //ud
//     }
//     inner(); //this -> global
//   }
// };
// car.describe(); //this -> car


//function is called in browser
// function whoAmI() {
//   console.log(this === window);
// }
// whoAmI(); //true

// "use strict"; //execute in nodejs
// // In strict mode, if a function is called with no owner, this becomes undefined, not the global/window object.

// console.log("Scenario 1");
// console.log(this); //same as non strict -> {}

// console.log("Scenario 2");
// function fnGlobal() {
//   console.log(this); //ud
// }
// fnGlobal();

// console.log("Scenario 3");
// var obj = {
//   prop: "I am a property",
//   show: function() {
//     console.log(this.prop);
//   }
// };
// obj.show(); //this points to obj


// "use strict"; //execute in browser
// In strict mode, if a function is called with no owner, this becomes undefined, not the window object.
// console.log("Scenario 1");
// console.log(this); // this -> window

// console.log("Scenario 2");
// function fn() {
//   console.log(this);
// }
// fn(); //this -> undefined

// console.log("Scenario 3");
// var obj = {
//   name: "Scaler",
//   show: function() {
//     console.log(this.name);
//   }
// };
// obj.show(); //this -> obj

// console.log("Scenario 4");
// var fn = obj.show;
// fn(); //this -> ud


// const obj = {
//   name: "Scaler",
//   show: function () {
//     console.log(this); //set timeout invokes function with this -> window object. 
//   },
// };

// In a browser timer callback, setTimeout invokes the callback with the browser's global context, so this is typically window


// setTimeout(obj.show, 1000);

// Summary of all cases : https://d2beiqkhq929f0.cloudfront.net/public_assets/assets/000/217/987/original/Screenshot_2026-08-11_170707.png?1786448234


// "use strict";
// function greet() {
//   console.log(this.name);
// }
// const p1 = { name: "Maya", hello: greet };
// const fn = p1.hello;

// fn(); //this -> ud


// //regular function
// function add(a,b){
//     return a+b;
// }


// //same thing using arrow functions
// const add = (a,b) => {
//     return a+b
// }
// arrow functions treat this keyword differently.

// Regular functions decide this at call time (look at the caller). Arrow functions decide this at definition time (look at where they're written)

const obj = {
    value: "Scaler",
    regularFunc: function(){
        console.log("regular: ", this.value);
    },
    arrowFn: () => {
        console.log("arrow: ", this.value);
    }
}

obj.regularFunc(); //Scaler
obj.arrowFn(); //this of arrow points to its parent'this . parent' this -> obj's this -> this -> window . arrow function this -> window 

// window.fname = "Annu";

const person = {
  fname: "Aarav",
  greet: function () {
    setTimeout(() => {
      console.log("Hello, " + this.fname); //Aarav
    }, 1000);
    
    setTimeout(function () {
      console.log("Hello, " + this.fname); //ud
    }, 2000);
  },
};

person.greet();

// let fn = person.greet; //this -> person
// fn(); //this -> window



//         Regular function	                                            Arrow function
// this determined by	The call site (who calls it)	                    The definition site (where it's written)
// Best used for: 	Object methods, anything needing dynamic this	        Callbacks, nested functions, anything that should "remember" the surrounding this
// Common mistake: Using it as a callback and losing the intended owner    Using it as an object method & never getting a real                                                                     owner in the first place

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

// function Student(name){
//     this.name = name;
// }
// //[] traverse over array of names and create 100 student profiles
// const a = new Student("Rahul")
// const b = new Student("Abhay")
// const c = new Student("Tejashree")

// console.log(a);
// console.log(b);
// console.log(c);

// 3. event handlers
// {/* <button id="btn">
//   <span>Click me</span>
  
// </button> */}

// const btn = document.querySelector("#btn");
// btn.addEventListener("click", function (e){
//     console.log(this);
//     console.log(this.children); //this refers to the ele on which event is registered.
//     console.log(e.target); 
//     console.log(e.currentTarget);
// })

// 4. borrowing methods

// 5. chaining methods
// this refers to the object immediately before the dot
// const counter = {
//     count: 0,
//     increment : function(){
//         this.count++;
//         return this;
//     }
// }

// counter.increment().increment().increment()
// console.log(counter.count);

// ways a function can be invoked

// Normal (plain) function invocation: Calling a function directly, fn(), no object attached.
// Method invocation: Calling a function as a property of an object, obj.fn(). The foundation of OOP in JS.
// Constructor invocation: Calling a function with new, like new Person(). Worth understanding properly.

// call apply bind -> "this" keyword plays a major role on how we use them.

// function foo (name) {
//     console.log("hello ", name);
// }

//arrow fn do not have their own this
// const foo = (name) => {
//     console.log("hello ", name);
// }

// const foo = name => console.log("hello ", name);

// this in Node.js, Non-Strict Mode

// console.log("Scenario 1");
// console.log(this);  //=> {} this keyword at top level is equal to EMPTY OBJECT 
// console.log(global);

// module.exports = {
//     foo
// }

// console.log("Scenario 2");
// function fnGlobal() {
//     // when a function is called with no owning object, non-strict JavaScript falls back to the runtime's global object. In Node, that's global.

//   console.log(this);//this points to global object
// }
// fnGlobal();

// console.log("Scenario 3");
// var obj = {
//   fn: function() {
//     console.log(this);
//   }
// };
// obj.fn(); 

// console.log("Scenario 4");
// var obj2 = {
//   fn: function() {
//     console.log(this); //obj2
//     var nestedFn = function() {
//       console.log(this); //global
//     };
//     nestedFn();
//   }
// };
// obj2.fn();


// this in the Browser, Non-Strict Mode

// console.log("Scenario 1");
// console.log(this); //window

// when a function is called with no owning object, non-strict JavaScript falls back to the runtime's global object. In Browser, that's window.
// console.log("Scenario 2");
// function exampleFunction() {
//   console.log(this); //window
// }
// exampleFunction();

// console.log("Scenario 3");
// var obj = {
//   prop: "I am a property",
//   show: function() {
//     console.log(this.prop); //I am a property
//   }
// };
// obj.show();

// console.log("Scenario 4");
// var obj2 = {
//   prop: "I am a property",
//   show: function() {
//     console.log(this); //obj2
//     function inner() {
//       console.log(this.prop); //ud
//     }
//     inner();
//   }
// };
// obj2.show();

//runtime: Node
// var car = {
//   brand: "Tesla",
//   describe: function() {
//     function inner() {
//       console.log(this.brand); //ud
//     }
//     inner();
//   }
// };
// car.describe();

//runtime: Browser
// function whoAmI() {
//   console.log(this === window);
// }
// whoAmI()

// Strict mode, introduced in ES5, exists to:

// Eliminate silent, confusing behaviors
// Prevent accidental creation of global variables
// Enforce better coding discipline
// Make JavaScript behave more predictably across environments
// Enable further optimizations inside JavaScript engines

// this in Node.js, Strict Mode

// "use strict"
// console.log("Scenario 1");
// console.log(this);


// In strict mode, if a function is called with no owner, this becomes undefined(irrespective of runtime), not the global object.

// "use strict";
// console.log("Scenario 2");
// function fnGlobal() {
//   console.log(this);
// }
// fnGlobal();

// "use strict";
// console.log("Scenario 3");
// var obj = {
//   prop: "I am a property",
//   show: function() {
//     console.log(this.prop);
//   }
// };
// obj.show();

// "use strict";
// console.log("Scenario 4");
// var obj2 = {
//   fn: function() {
//     console.log(this); //obj2
//     var nestedFn = function() {
//       console.log(this); //ud
//     };
//     nestedFn();
//   }
// };
// obj2.fn();

// this in the Browser, Strict Mode

// "use strict";
// console.log("Scenario 1");
// console.log(this); //window

// In strict mode, if a function is called with no owner, this becomes undefined(irrespective of runtime), not the window object.

// "use strict";
// console.log("Scenario 2");
// function exampleFunction() {
//   console.log(this); //ud
// }
// exampleFunction();


// "use strict";
// console.log("Scenario 3");
// var obj = {
//   name: "Scaler",
//   show: function() {
//     console.log(this.name);
//   }
// };
// obj.show();

// "use strict";

// console.log("Scenario 4");
// var fn = obj.show;
// fn();

// "use strict";
// function greet() {
//   console.log(this.name);
// }
// const p1 = { 
//     name: "Maya", 
//     hello: greet 
// };
// const fn = p1.hello;
// fn();


//arrow functions


const obj = {
  value: "Scaler",
  regularFunc: function() {
    console.log("Regular:", this.value);
  },
  arrowFunc: () => {
    console.log("Arrow:", this.value);
  }
};

obj.regularFunc();
obj.arrowFunc(); 
// arrow function's this is equal to parent's this. 
// obj is created at top level. so this at top level points to 

//arrow fn ingores how it is called. it looks at where it was written. it is written at global level. so this points to {} in node-runtime , window in browser runtime and undefined in both node and browser in strict mode

// const person = {
//   fname: "Aarav",
//   greet: function () {
//     setTimeout(() => {
//       console.log("Hello, " + this.fname);
//     }, 1000);
    
//     setTimeout(function () {
//       console.log("Hello, " + this.fname);
//     }, 2000);
//   },
// };

// person.greet();

// function foo() {
//       console.log("Hello, " + this.fname);
//     }

// foo() this -> window 
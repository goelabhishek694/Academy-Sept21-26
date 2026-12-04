// function toastBread(){
//     //something
// }


// makeChai()
// .then(function(chaiResult){
//     console.log(chaiResult);
//     return toastBread(chaiResult);
// })
// .then(function(breadResult){
//     console.log(breadResult);
//     return serveBreakfast(chaiResult);
// })
// .then(function(breakfastResult){
//     console.log(breakfastResult);
// })
// .catch(function(err){
//     console.log(err);
// })

// const chaiResult = await makeChai();
// console.log(chaiResult);
// const breadResult = await toastBread();
// console.log(breadResult);
// const breakfastResult = await serveBreakfast();
// console.log(breakfastResult);


// async function fetchData(){
//     return "data"
//     // return Promise.resolve("data")
// }

// const result = fetchData();
// console.log(result);


// async function doNothing(){
//     //no return statement
// }

// doNothing()
// .then(function(result){
//     console.log(result);    
// });

async function fetchData(){
    return new Promise(function(resolve, reject){
        resolve("already a promise")
    })
}

// fetchData()
// .then(function(val){
//     console.log(val);
// });

// <-----------AWAIT------------>

// async function foo(){
//     console.log("hello");
//     console.log(await fetchData());
//     console.log("bye");
// }
// foo();
// console.log("how r u ?");


// 1. it pauses the execution of that async function(here foo) at that line (here 63)
// 2. it waits for the promise to be settled (resolve, rejected)
// 3. once settled, it resumes the function and gives u the resolvd value

// o/p
// hello
// how r u 
// already a promise
// bye

// const p = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve("Promise resolved")
//     }, 2000);
// });

async function handlePromise(){
    console.log("before await");
    const value = await p; //execution stops here
    console.log("after await");
    console.log(value);
}

// handlePromise();
// console.log("outside the async function"); // code flow resumes here 
//some code 
//some sync function 

//sequential await behaviour

const p1 = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve("1st Promise resolved")
    }, 1000);
});

const p2 = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve("2nd Promise resolved")
    }, 3000);
});

async function test(){
    console.log("Start");
    const val1 = await p2; //function execution is suspended.
    console.log(val1);
    const val2 = await p1; 
    console.log(val2);
    console.log("End");
}

test();

// setTimeout(function(){
//     test();
// }, 3000);

//nothing to execute
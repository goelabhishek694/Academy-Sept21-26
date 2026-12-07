// .all 
// allSettled
// race
// any

// 1 async operation = just use await
// N async operations = you need a combinator

// e-commerece-app -> dashboard 
// CPU usage 
// memory usage 
// network acitivity log 
// disk space log


// A: load all four. if any one fails , abort everything nd show error . all or nothing. [Promise.all]
// B: load all four. if some fail, that is okay. show th data you got. and show error for the ones that failed. [Promise.allSettled]
// C: you have 3 backup servers. whichever responds first, connect to that one. [Promise.race]
// D: you have 3 backup servers. some might be down. you want the first one that can actually respond and process your request positively. [Promise.any]


function simulateAsync(name, delay, shouldFail = false) {
    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error(`${name} failed`));
            } else {
                resolve(`${name} completed in ${delay} ms`)
            }
        }, delay)
    })
}


// async function test(){
//     const result = await simulateAsync("FileRead", 1000);
//     console.log(result);
// }

// test();


// <--------Promise.all-------->

//syntax
// Promise.all([p1,p2,p3])
// .then(results => {
//     console.log(results); //array [r1,r2,r3]   
// })
// .catch(err => {
//     console.log(err);
// })

// async function demoAll_Success(){
//     console.log("--- Promise.all: All Succeed ---");
//   console.log("Starting all operations...");

//   const results = await Promise.all([
//     simulateAsync("CPU log", 2000),
//     simulateAsync("Memory Log", 1000),
//     simulateAsync("Network Log", 1500),
//   ]);

//   console.log("All done");
//   console.log(results);
// }

// demoAll_Success()

// async function demoAll_Failure(){
//     try{
//         console.log("--- Promise.all: All Failure ---");
//         console.log("Starting all operations...");
        
//         const results = await Promise.all([
//             simulateAsync("CPU log", 2000, true),
//             simulateAsync("Memory Log", 1000),
//             simulateAsync("Network Log", 1500),
//         ]);
        
//         console.log("All done");
//         console.log(results);
//     }catch(err){
//         console.log(err);
        
//     }
// }

// demoAll_Failure()

//promise.all usecase

// 1. u need all results to proceed
// 2. a partial resul is useless or dangerous
// 3. loading alll configuration files before starting a server
// 4. validating all form fields before submitting

// do not use Promise. all when 

// 1. you want partial result , even is some fail
// 2. you only need the fastest result

//QUIZ

// const p1 = Promise.resolve("A");
// const p2 = Promise.resolve("B");
// const p3 = Promise.resolve("C");
// const results = await Promise.all([p3, p1, p2]);
// console.log(results); //[C,A,B]


// <-----------Promise.allSettled----------->

// async function demoAllSettled_Success(){
//     console.log("--- Promise.allSettled: All Succeed ---");
//   console.log("Starting all operations...");

//   const results = await Promise.allSettled([
//     simulateAsync("CPU log", 2000),
//     simulateAsync("Memory Log", 1000, true),
//     simulateAsync("Network Log", 1500),
//   ]);

//   console.log("AllSettled done");
//   console.log(results);

//   results.forEach((result, index)=>{
//     if(result.status == "fulfilled"){
//         console.log(`${index} Success: ${result.value}`);
//     }else{
//         console.log(`${index} Failed: ${result.reason}`);
//     }
//     }
//   )
// }

// demoAllSettled_Success()

// async function demoAllSettled_Filter(){
//     console.log("--- Promise.allSettled: All Succeed ---");
//   console.log("Starting all operations...");

//   const results = await Promise.allSettled([
//     simulateAsync("CPU log", 2000),
//     simulateAsync("Memory Log", 1000, true),
//     simulateAsync("Network Log", 1500),
//   ]);

//   console.log("AllSettled done");
//   console.log(results);

//   const success = results.filter(result=>result.status == "fulfilled");
//   const failure = results.filter(result=>result.status == "rejected");

//   console.log(success);
//   console.log(failure);
  
// }

// demoAllSettled_Filter()

async function foo() {
    
    const results = await Promise.allSettled([
        Promise.resolve(10),
        Promise.reject("oops"),
        Promise.resolve(30)
    ]);
    console.log(results[1]);
}
foo();
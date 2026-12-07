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
//             simulateAsync("Memory Log", 1000, true),
//             simulateAsync("Network Log", 1500, true),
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

// async function foo() {

//     const results = await Promise.allSettled([
//         Promise.resolve(10),
//         Promise.reject("oops"),
//         Promise.resolve(30)
//     ]);
//     console.log(results[1]);
// }
// foo();


// <----------Promise.race-------->

// async function demoRace_FastestWins() {
//   console.log("--- Promise.race: Fastest Wins ---");
//   try {
//     const result = await Promise.race([
//       simulateAsync("Slow Server", 3000),
//       simulateAsync("Medium Server", 2000),
//       simulateAsync("Fast Server", 1000)
//     ]);
//     console.log("Winner:", result);
//   } catch (error) {
//     console.log("Error:", error.message);
//   }
// }

// demoRace_FastestWins();


// async function demoRace_FastestFails() {
//   console.log("\n--- Promise.race: Fastest FAILS ---");
//   try {
//     const result = await Promise.race([
//       simulateAsync("Slow Server", 3000),
//       simulateAsync("Medium Server", 2000),
//       simulateAsync("Broken Server", 500, true)  // Fastest, but FAILS
//     ]);
//     console.log("Winner:", result);
//   } catch (error) {
//     console.log("Race lost:", error.message);
//   }
// }

// demoRace_FastestFails();

//stock market -> 1. zerodha 2. groww 3.hdfc securities

// QUIZ
// async function foo(){

//     const result = await Promise.race([
//         new Promise(resolve => setTimeout(() => resolve("A"), 100)),
//         new Promise(reject => setTimeout(() => reject("B"), 50)),
//         new Promise(resolve => setTimeout(() => resolve("C"), 200))
//     ]);
//     console.log(result);
// }
// foo();

// <--------Promise.any-------->


// async function demoAny_FirstSuccess() {
//   console.log("--- Promise.any: First Success ---");
//   try {
//     const result = await Promise.any([
//       simulateAsync("Server A", 3000),
//       simulateAsync("Server B", 500, true),   // Fails fast
//       simulateAsync("Server C", 1000, true),  // Also fails
//       simulateAsync("Server D", 2000)
//     ]);
//     console.log("First success:", result);
//   } catch (error) {
//     console.log("All failed:", error.message);
//   }
// }

// demoAny_FirstSuccess();

// async function demoAny_AllFail() {
//   console.log("\n--- Promise.any: ALL Fail ---");
//   try {
//     const result = await Promise.any([
//       simulateAsync("Server A", 1000, true),
//       simulateAsync("Server B", 500, true),
//       simulateAsync("Server C", 1500, true)
//     ]);
//     console.log("Success:", result);
//   } catch (error) {
//     console.log("Error type:", error.constructor.name);
//     console.log("Message:", error.message);
//     console.log("Individual errors:", error.errors.map(e => e.message));
//   }
// }

// demoAny_AllFail(); //aggregate error

//Promise.race
// Problem statement
//u r performing an async operation, it can take time . we need a timeout , so that after a ceratin time , the operation fails and throws an error. 


// function withTimeout(promise, delay) {
//     const timeoutPromise = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject(new Error(`Operation timed out after ${delay}ms`))
//         }, delay);
//     })
//     //which ever promise settles the fastest, wins.
//     return Promise.race([timeoutPromise, promise])
// }

// withTimeout(p1, 1000);

// async function demoTimeout() {
//     console.log("--- Timeout Pattern ---");

//     // Case 1: Operation is fast enough
//     try {
//         const result = await withTimeout(
//             simulateAsync("Fast Read", 1000),
//             2000  // 2 second deadline
//         );
//         console.log("Case 1 (fast):", result);
//     } catch (error) {
//         console.log("Case 1 error:", error.message);
//     }

//     //   Case 2: Operation is too slow
//     try {
//         const result = await withTimeout(
//             simulateAsync("Slow Read", 5000),
//             2000  // 2 second deadline
//         );
//         console.log("Case 2 (slow):", result);
//     } catch (error) {
//         console.log("Case 2 error:", error.message);
//     }
// }

// demoTimeout();

//retry mechanism

async function retry(fn, retries = 3, delay = 100) {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            console.log(`Attempt ${attempt}`);
            const result = await fn();
            console.log(`succeded on attempt ${attempt}`);
            return result;
        } catch (err) {
            console.log(`Attempt ${attempt} failed: ${err.message}`);
            if(attempt == retries){
                throw new Error(`Failed after ${retries} attempts. Last error: ${err.message}`)
            }
            console.log(`Waiting for ${delay}ms before retrying again`);
            await new Promise(resolve => setTimeout(resolve,delay));
        }
    }
}

// Simulate an operation that fails the first 2 times, then succeeds
function createFlakyOperation() {
  let callCount = 0;
  return function () {
    callCount++;
    if (callCount <= 2) {
      return simulateAsync(`Call-${callCount}`, 300, true);  // fail
    }
    return simulateAsync(`Call-${callCount}`, 300, false);    // succeed
  };
}

async function demoRetry() {
  console.log("--- Retry Pattern ---");
  const flakyOp = createFlakyOperation();
  
  try {
    const result = await retry(flakyOp, 5, 500);
    console.log("Final result:", result);
  } catch (error) {
    console.log("Gave up:", error.message);
  }
}

demoRetry();
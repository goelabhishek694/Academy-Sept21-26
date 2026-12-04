function placeOrder(drink) {
    return new Promise(function (resolve, reject) {
        if (drink == "coffee") {
            resolve("order placed for coffee")
        } else {
            reject("Sorry, we only serve coffee")
        }
    })
}

function processOrder(orderMessage) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            resolve(orderMessage + " -> processed and served")
        }, 2000)
    })
}

function generateBill(processedMessage) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            resolve(processedMessage + " -> bill generated(Rs. 238)")
        }, 1000)
    })
}

// placeOrder("coffee")
// .then(function(order){
//     console.log(order);
//     return processOrder(order)
// })
// .then(function(processed){
//     console.log(processed);
//     return generateBill(processed)
// })
// .then(function(generated){
//     console.log(generated);
// })
// .catch(function(err){
//     console.log(err);
// })

// async function serveCustomer(drink) {
//     try {
//         const order = await placeOrder(drink);
//         console.log(order);
//         const processed = await processOrder(order);
//         console.log(processed);
//         const bill = await generateBill(processed);
//         console.log(bill);
//     } catch (err) {
//         console.log(err);  
//     }finally{
//         console.log("customer served");

//     }
// }

async function serveCustomer(drink) {
    let order,processed,bill;
    try {
        order = await placeOrder(drink);
        console.log(order);
    } catch (err) {
        console.log("error while placing order => ", err);
        return;
    }

    try {

        processed = await processOrder(order);
        console.log(processed);
    } catch (err) {
        console.log("error while processing order => ", err);
        return;
    }

    try {
        bill = await generateBill(processed);
        console.log(bill);
    } catch (err) {
        console.log(err);
    }
    finally {
        console.log("thank you, visit again !!");

    }
}

serveCustomer("tea")


async function doWork() {
  try {
    const a = await step1(); // succeeds
    const b = await step2(); // REJECTS
    const c = await step3();
    console.log("Done");
  } catch (err) {
    console.log("Failed:", err);
  }
}

doWork()
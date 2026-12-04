function fetchUser() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve("User data fetched");
    }, 2000);
  });
}

function fetchAnalytics() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve("Analytics data loaded");
    }, 3000);
  });
}

function fetchActivity() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve("Activity summary ready");
    }, 1500);
  });
}

// sequential loading 

// async function loadDashboard() {
//   try {
//     console.log("Loading dashboard...");
//     const user = await fetchUser();
//     console.log(user);
//     const analytics = await fetchAnalytics();
//     console.log(analytics);
//     const activity = await fetchActivity();
//     console.log(activity);
//     console.log("Dashboard fully loaded!");
//   } catch (error) {
//     console.log("Error:", error);
//   }
// }
// loadDashboard();


//concurrent loading
// async function loadDashboard() {
//   try {
//     console.log("Loading dashboard...");
//     const user = await fetchUser();
//     console.log(user);

//     const analytics = fetchAnalytics();
//     const activity = fetchActivity();

//     const promise = Promise.all([analytics, activity]);
//     console.log(promise);
//     console.log(await promise);
    
    
//     // console.log(analyticsRes);
//     // console.log(activityRes);
    
//     // console.log(promise[0]);
//     // console.log(promise[1]);
    
//     console.log("Dashboard fully loaded!");
//   } catch (error) {
//     console.log("Error:", error);
//   }
// }
// loadDashboard();


// async function loadData() {
//   const a = await fetchA(); //2sec
//   const b = await fetchB(); //3 sec
//   return [a, b];
// } //5sec

// async function loadData() {
//   const a = fetchA();
//   const b = fetchB();
//   return Promise.all([a, b]);
// } //3sec


console.log("1");
async function test() {
  console.log("2");
  await Promise.resolve();
  console.log("3");
}
test();
setTimeout(function () {
  console.log("4");
}, 0);
console.log("5");

// AI Prompt : I have this JavaScript code [paste code]. I predict the output order is: 1, 2, 5, 3, 4. Am I correct? If not, explain which step I got wrong and why, but do not give me the full answer immediately. Help me figure out the correct order by asking me about the event loop priority rules.

// I am building a user profile page. I need to load: user basic info, user posts, user friends list, user notification count, and user settings. Help me figure out which of these API calls depend on each other and which are independent. Then suggest which ones should be sequential and which should use Promise.all. Do not write the code. Just give me the dependency analysis.


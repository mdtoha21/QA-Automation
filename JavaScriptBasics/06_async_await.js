// ============================================================
// TOPIC 6: Async JavaScript (async/await)
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 06_async_await.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// The function `fetchUserData` below returns a Promise.
// Write an async function called `printUser` that:
//   1. Awaits `fetchUserData()`
//   2. Logs: "User: [name], Role: [role]"
//      (name and role come from the resolved object)
// Then call `printUser()`.

function fetchUserData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "Toha", role: "QA Engineer" });
    }, 500);
  });
}
async function printUser(){

const {name,role}= await fetchUserData();

console.log(`User: ${name}, Role: ${role}`);


}

// YOUR CODE HERE

//printUser();


// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// The function `fetchTestStatus` randomly fails (rejects) sometimes.
// Write an async function called `checkStatus` that:
//   1. Awaits `fetchTestStatus()`
//   2. If it succeeds, logs: "Status: [the resolved value]"
//   3. If it fails (throws), catches the error and logs:
//      "Error caught: [error message]"
// Call `checkStatus()` multiple times to see both outcomes.

function fetchTestStatus() {
  return new Promise((resolve, reject) => {
    const passed = Math.random() > 0.5;
    setTimeout(() => {
      if (passed) resolve("passed");
      else reject(new Error("Test failed unexpectedly"));
    }, 300);
  });
}

// YOUR CODE HERE

async function checkStatus(){

try{
  const status=await fetchTestStatus();

  console.log(`Status: ${status}`);
  

}
catch(error){

  console.log(`Error caught:${error}`);

}


}

checkStatus();
checkStatus();
checkStatus();

// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// You have 3 async functions below that simulate loading test data.
// Write an async function called `loadAll` that:
//   1. Runs all 3 functions AT THE SAME TIME using Promise.all()
//      (do NOT await them one by one — that would be slow)
//   2. Logs all 3 results together once they all finish
// Call `loadAll()`.
// Hint: const [a, b, c] = await Promise.all([...])

async function loadSuite()    { return new Promise(r => setTimeout(() => r("Suite loaded"),    400)); }
async function loadTestData() { return new Promise(r => setTimeout(() => r("Test data loaded"), 300)); }
async function loadConfig()   { return new Promise(r => setTimeout(() => r("Config loaded"),    200)); }

// YOUR CODE HERE


async function loadAll(){
  const [suit, testdata, config] = await Promise.all([
    loadSuite(),
    loadTestData(),
    loadConfig()
  ]);
  console.log(suit);
  console.log(testdata);
  console.log(config);
}

loadAll();
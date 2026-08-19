// ============================================================
// TOPIC 4: Functions
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 04_functions.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Write a regular function called `greetTester` that:
//   - Takes two parameters: `name` and `role`
//   - `role` should have a default value of "QA Engineer"
//   - Returns the string: "Hello, [name]! Welcome, [role]."
// Then rewrite the EXACT same function as an arrow function
// called `greetTesterArrow`.
// Call both functions and log the results.

// Regular function:
// YOUR CODE HERE

function greetTester(name,role="QA-engineer"){
  return `Hello, ${name}, Welcome ${role}`;
}

// Arrow function:
// YOUR CODE HERE
const greetTesterArrow=(name, role="QA-Engineer") => {


  return `Hello ${name}, Welcome ${role} `;
};

// Call both and log:
// YOUR CODE HERE


const result=greetTester("Toha");

console.log(`${result}`);

const result2=greetTesterArrow("Alice");
console.log(result2);

// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Write a function called `calculatePassRate` that:
//   - Takes two parameters: `passed` and `total`
//   - Returns the pass rate as a percentage rounded to 1 decimal
//     e.g. passed=45, total=60 → returns 75.0
// Hint: use (passed / total * 100).toFixed(1)
// Call it with a few different numbers and log the results.

// YOUR CODE HERE

function calculatePassRate(passed,total){

  return (passed/total * 100).toFixed(1);

}

console.log(`${calculatePassRate(45,60)}`);

// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// You have the function `runTest` below. It calls a `callback`
// function after running.
// Your job:
//   1. Call `runTest` and pass an arrow function as the callback
//      that logs: "Callback received! Test status: [status]"
//      (status is passed into your callback from runTest)
//   2. Call `runTest` a second time with a DIFFERENT callback
//      that logs: "Done. Status was: [status]"

function runTest(testName, callback) {
  console.log(`Running: ${testName}`);
  const status = "passed";
  callback(status);
}

// YOUR CODE HERE

runTest("Login-test",(status)=>{
  console.log(`Callback received, Status: ${status}`);

});


runTest("Login-test",(status)=>{
  console.log(`Done, Status was ${status}`);

});

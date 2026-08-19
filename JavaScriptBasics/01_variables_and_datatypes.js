// ============================================================
// TOPIC 1: Variables & Data Types
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 01_variables_and_datatypes.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Create 3 variables:
//   - A string variable called `firstName` with your first name
//   - A number variable called `age` with your age
//   - A boolean variable called `isStudent` set to true
// Then log all 3 variables in a single console.log() like:
//   "Name: John, Age: 25, Student: true"
// Use a template literal (backtick string).

// YOUR CODE HERE
const firstName = "Toha";

const age = 30;
const isStudent = true;
console.log(`Name: ${firstName}, Age: ${age}, Student?: ${isStudent}`);

// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// You are given an array called `browserList`.
// 1. Add "Firefox" to the END of the array
// 2. Add "Safari" to the BEGINNING of the array
// 3. Log the final array

const browserList = ["Chrome", "Edge"];

// YOUR CODE HERE
browserList.push("Firefox");
browserList.unshift("Safari");

console.log(browserList);




// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// You are given an object called `testCase`.
// 1. Add a new property `status` with value "passed"
// 2. Change the `priority` value from "low" to "high"
// 3. Log the full updated object

const testCase = {
  id: 101,
  name: "Login Test",
  priority: "low"
};

// YOUR CODE HERE

testCase.priority="high";
testCase.status="passed";

console.log(testCase);


// ============================================================
// TOPIC 2: Operators
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 02_operators.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// You have two test scores below.
// Using comparison operators, log:
//   - Whether score1 is greater than score2 (true/false)
//   - Whether score1 is exactly equal to 85 (use ===)
//   - Whether score2 is NOT equal to 100 (use !==)

const score1 = 85;
const score2 = 72;

// YOUR CODE HERE
const gtrtn=score1>score2;
console.log(gtrtn);
const eql=score1===85;
console.log(eql);
const neql=score2!==100;
console.log(neql);





// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// A test should run only if BOTH conditions are true:
//   - `isLoggedIn` is true
//   - `hasPermission` is true
// Log "Test can run" if both are true, otherwise log "Test blocked"
// Use a logical AND operator (&&) inside a single console.log or if/else.

const isLoggedIn = true;
const hasPermission = true;

// YOUR CODE HERE

if(isLoggedIn && hasPermission){
console.log("Test can run");
}
else {
    console.log("Test blocked");
}



// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Calculate the following and log each result:
//   - The remainder when 10 is divided by 3  (use %)
//   - The result of 5 + "3"  (what do you notice? log it)
//   - The result of 5 + Number("3")  (what changed? log it)
// After logging, add a comment explaining what you observed
// about the second and third calculations.

// YOUR CODE HERE
console.log(10%3);
console.log(5+"3");
console.log(5+Number("3"));



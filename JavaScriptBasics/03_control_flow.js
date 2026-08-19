// ============================================================
// TOPIC 3: Control Flow
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 03_control_flow.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Write a function called `getTestResult` that takes a number
// score (0-100) and returns a string based on these rules:
//   - 90 and above  → "Pass - Excellent"
//   - 70 to 89      → "Pass - Good"
//   - 50 to 69      → "Pass - Average"
//   - Below 50      → "Fail"
// Then call the function with scores: 95, 78, 55, 30
// and log each result.

function getTestResult(score) {
  // YOUR CODE HERE

  if(score>=90){
    console.log("Pass - Excellent");
  }
  else if(score>=70){
    console.log("Pass - Good");
  }
  else if(score>=50){
    console.log("Pass - Average");
  }
  else {
    console.log("Fail");
  }

}

// Call the function here:
// YOUR CODE HERE
getTestResult(80);





// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// You have an array of test names below.
// Use a `for...of` loop to log each test name with its
// position number (starting from 1), like:
//   "1. Login Test"
//   "2. Logout Test"
//   etc.

const testNames = ["Login Test", "Logout Test", "Search Test", "Checkout Test"];

// YOUR CODE HERE
let count=1;
for(const test of testNames){
  console.log(`${count}. ${test}`);
  count++;
}



// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Write a `switch` statement that takes a variable `browser`
// and logs the matching test instruction:
//   "chrome"   → "Launch Chrome with --no-sandbox flag"
//   "firefox"  → "Launch Firefox in headless mode"
//   "safari"   → "Launch Safari on macOS only"
//   anything else → "Browser not supported"
// Test it with at least 3 different browser values by changing
// the value of the `browser` variable.

const browser = "safarin";

// YOUR CODE HERE

switch(browser){
  case "chrome":
    console.log("Launch Chrome with --no-sandbox fla");
    break;
  case "firefox":
    console.log("Launch Firefox in headless mode");
    break;
  case "safari":
    console.log("Launch Safari on macOS only");
    break;
  default:
    console.log("Browser not supported");
}

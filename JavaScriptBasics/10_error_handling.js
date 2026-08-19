// ============================================================
// TOPIC 10: Error Handling
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 10_error_handling.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// The function `parseConfig` below throws an error if
// the input is not valid JSON.
// Wrap the call inside a try/catch/finally block:
//   - In `try`: call parseConfig() with the bad input and log the result
//   - In `catch`: log "Config error: [error message]"
//   - In `finally`: log "Config loading attempt finished."
// Test it with BOTH inputs: `badInput` and `goodInput`.

function parseConfig(str) {
  return JSON.parse(str);
}

const badInput  = "this is not json";
const goodInput = '{"browser":"chromium","headless":true}';

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Write a function called `validateScore` that:
//   - Takes a score number as input
//   - Throws an Error with message "Score must be between 0 and 100"
//     if the score is less than 0 OR greater than 100
//   - Returns the score if it's valid
// Then call it with scores: 85, -5, 110, 0
// Wrap each call in try/catch and log either the valid score
// or the error message.

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// The async function `fetchData` below sometimes rejects.
// Write an async function called `safeRun` that:
//   1. Tries to await `fetchData(id)`
//   2. If successful, logs: "Data received: [result]"
//   3. If it fails, logs: "Failed to fetch id [id]: [error message]"
// Call `safeRun` with ids: 1, 2, 3 — (id=2 will always fail)

async function fetchData(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 2) reject(new Error("Record not found"));
      else resolve(`Test result for id ${id}`);
    }, 200);
  });
}

// YOUR CODE HERE



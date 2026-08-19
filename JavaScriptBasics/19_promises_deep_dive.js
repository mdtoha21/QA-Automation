// ============================================================
// TOPIC 19: Promises Deep Dive (chaining, race, allSettled)
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 19_promises_deep_dive.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 — .then() chaining
// ------------------------------------------------------------
// `fetchRawResult()` resolves with a raw string "PASSED".
// Chain THREE .then() calls (not async/await) that:
//   1. Convert it to lowercase
//   2. Wrap it as an object: { status: <value> }
//   3. Log: "Final result: {"status":"passed"}" (use JSON.stringify)
// Add a .catch() at the end too.

function fetchRawResult() {
  return new Promise((resolve) => setTimeout(() => resolve("PASSED"), 200));
}

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 — Promise.race() (timeout pattern)
// ------------------------------------------------------------
// This is a REAL pattern used in test automation: race an actual
// request against a timeout so your test doesn't hang forever.
// `slowRequest()` takes 2 seconds to resolve.
// Write a function `withTimeout(promise, ms)` that returns a NEW
// promise which rejects with an Error("Timed out") if `promise`
// hasn't resolved within `ms` milliseconds, using Promise.race().
// Call withTimeout(slowRequest(), 500) and log either the result
// or the caught timeout error.

function slowRequest() {
  return new Promise((resolve) => setTimeout(() => resolve("data loaded"), 2000));
}

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 — Promise.allSettled()
// ------------------------------------------------------------
// You have 3 test-running promises below; `flaky2` REJECTS.
// If you used Promise.all(), the whole thing would short-circuit on
// the rejection. Use Promise.allSettled() instead so you get ALL
// results, then log a summary: how many "fulfilled" vs "rejected".

function testA() { return new Promise((resolve) => setTimeout(() => resolve("Test A passed"), 100)); }
function flaky2() { return new Promise((_, reject) => setTimeout(() => reject(new Error("Test B crashed")), 150)); }
function testC() { return new Promise((resolve) => setTimeout(() => resolve("Test C passed"), 120)); }

// YOUR CODE HERE

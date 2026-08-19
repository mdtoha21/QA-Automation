// ============================================================
// TOPIC 17: Array Higher-Order Methods (map, filter, reduce, find, some, every)
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 17_array_higher_order_methods.js
// ============================================================

const testResults = [
  { name: "Login Test", status: "passed", duration: 320 },
  { name: "Checkout Test", status: "failed", duration: 900 },
  { name: "Search Test", status: "passed", duration: 210 },
  { name: "Cart Test", status: "failed", duration: 450 },
  { name: "Profile Test", status: "skipped", duration: 0 }
];

// ------------------------------------------------------------
// PROBLEM 1 — filter()
// ------------------------------------------------------------
// Get an array of only the FAILED test names (just the names, as
// strings) using .filter() + .map() chained together.
// Log the result.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 — map()
// ------------------------------------------------------------
// Turn `testResults` into an array of formatted strings like:
//   "Login Test - PASSED (320ms)"
// (status should be uppercase). Log the resulting array.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 — reduce()
// ------------------------------------------------------------
// Use .reduce() to turn `testResults` into a single summary object:
//   { passed: 2, failed: 2, skipped: 1 }
// Log the result.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4 — find(), some(), every()
// ------------------------------------------------------------
// 1. Use .find() to get the first FAILED test object and log its name.
// 2. Use .some() to log whether ANY test took longer than 800ms.
// 3. Use .every() to log whether ALL tests have a status of "passed"
//    (should be false here).

// YOUR CODE HERE

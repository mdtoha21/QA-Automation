// ============================================================
// TOPIC 8: String Methods
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 08_string_methods.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// You receive a raw URL from a test log (messy with spaces).
// Using string methods, do the following and log each result:
//   1. Remove the leading/trailing spaces with .trim()
//   2. Check if the trimmed URL starts with "https" (true/false)
//   3. Check if it includes the word "login" (true/false)

const rawUrl = "   https://example.com/login/page   ";

// 1. Trim it:
// YOUR CODE HERE

// 2. Starts with "https":
// YOUR CODE HERE

// 3. Includes "login":
// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// You have an array of test log lines below.
// Some are error lines, some are info lines.
// Use `.filter()` + `.includes()` to get ONLY the lines that
// contain the word "ERROR" and log the filtered array.

const logLines = [
  "INFO: Test started",
  "ERROR: Element not found",
  "INFO: Navigated to homepage",
  "ERROR: Timeout exceeded",
  "INFO: Test completed",
];

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Build a test report string using a template literal.
// You have the variables below. Create a multi-line string
// (using a template literal) that looks EXACTLY like this:
//
// --- Test Report ---
// Test: Login Test
// Status: passed
// Duration: 1200ms
// Tester: Toha
// -------------------
//
// Then log it.

const testName2   = "Login Test";
const testStatus  = "passed";
const duration    = 1200;
const testerName  = "Toha";

// YOUR CODE HERE



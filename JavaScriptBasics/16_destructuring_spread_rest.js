// ============================================================
// TOPIC 16: Destructuring, Spread & Rest
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 16_destructuring_spread_rest.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 — Object destructuring (with rename + default)
// ------------------------------------------------------------
// From `testResult` below, destructure into variables in ONE line:
//   - `name`         (keep as `name`)
//   - `status`       renamed to `result`
//   - `duration`     with a default value of 0 (in case it's missing)
// Then log: "[name] -> [result] ([duration]ms)"

const testResult = {
  name: "Login Test",
  status: "passed"
  // duration is missing on purpose
};

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 — Spread: merge & clone without mutating
// ------------------------------------------------------------
// You have a `baseConfig` and an `envOverrides` object.
// 1. Create a NEW object `finalConfig` that merges them (envOverrides
//    values should win on conflicts) WITHOUT modifying either original.
// 2. Create a NEW array `allBrowsers` that combines `browsers` and
//    `extraBrowsers` WITHOUT modifying either original array.
// Log both `finalConfig` and `allBrowsers`, then log the originals
// too, to prove they weren't mutated.

const baseConfig = { retries: 0, timeout: 5000, headless: true };
const envOverrides = { timeout: 10000, headless: false };

const browsers = ["chromium", "firefox"];
const extraBrowsers = ["webkit"];

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 — Rest parameters
// ------------------------------------------------------------
// Write a function `runSuite(suiteName, ...testNames)` that:
//   - Takes a suite name, then any number of test names
//   - Logs: "Suite: [suiteName] (N tests)" where N is testNames.length
//   - Then logs each test name prefixed with "  - "
// Call it with a suite name and at least 4 test names.

// YOUR CODE HERE

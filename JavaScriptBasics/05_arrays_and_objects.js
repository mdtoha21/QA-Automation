// ============================================================
// TOPIC 5: Arrays & Objects
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 05_arrays_and_objects.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// You have an array of test results below.
// Using array methods (NOT a for loop), do the following:
//   1. Use `.filter()` to get only the tests that "failed"
//      and log them
//   2. Use `.find()` to get the first test with priority "high"
//      and log it
//   3. Use `.map()` to create a new array of just the test names
//      (strings only, not objects) and log it

const results = [
  { name: "Login Test",    status: "passed", priority: "high"   },
  { name: "Signup Test",   status: "failed", priority: "medium" },
  { name: "Search Test",   status: "passed", priority: "low"    },
  { name: "Payment Test",  status: "failed", priority: "high"   },
  { name: "Logout Test",   status: "passed", priority: "medium" },
];

// 1. Failed tests:
// YOUR CODE HERE
const failedTests=results.filter(test =>test.status==="failed");
console.log(failedTests);



// 2. First high priority test:
// YOUR CODE HERE
const high_priority=results.find(test=>test.high_priority==="high");
console.log(high_priority);


// 3. Array of just names:
// YOUR CODE HERE
const names=results.map(test=>test.name);
console.log(names);



// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Use destructuring to extract values from the object and array below.
//   1. Destructure `testConfig` to get `browser`, `headless`, and `timeout`
//      into separate variables. Log each one.
//   2. Destructure `topThreeBrowsers` to get the first and second
//      browser into variables `first` and `second`. Log both.

const testConfig = {
  browser: "chromium",
  headless: true,
  timeout: 30000,
  retries: 2
};

const topThreeBrowsers = ["chromium", "firefox", "webkit"];

// 1. Destructure object:
// YOUR CODE HERE

const {browser,timeout,headless}=testConfig;
console.log(timeout);




// 2. Destructure array:
// YOUR CODE HERE

const [first, third]=topThreeBrowsers;

console.log(first);
console.log(third);

// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Use the spread operator (...) to:
//   1. Merge `defaultConfig` and `overrideConfig` into a new object
//      called `finalConfig`. If a key exists in both, the value from
//      `overrideConfig` should win. Log `finalConfig`.
//   2. Combine `suite1` and `suite2` into one array called `allTests`.
//      Log `allTests`.

const defaultConfig  = { browser: "chromium", headless: true,  timeout: 30000 };
const overrideConfig = { headless: false, timeout: 60000, status: true};

const suite1 = ["Login Test", "Signup Test"];
const suite2 = ["Search Test", "Checkout Test", "Logout Test"];

// 1. Merge objects:
// YOUR CODE HERE
const finalConfig = { ...defaultConfig, ...overrideConfig };

console.log(finalConfig);

// 2. Combine arrays:
// YOUR CODE HERE
const allTests = [...suite1, ...suite2];

console.log(allTests);


// ============================================================
// EXTRA PRACTICE: Async / Await / Promises
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Run with: node 06b_async_practice.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// `getPageTitle` returns a Promise that resolves with a page title.
// Write an async function called `printTitle` that:
//   1. Awaits `getPageTitle()`
//   2. Logs: "Page title is: [title]"
// Then call `printTitle()`.

function getPageTitle() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Dashboard | MyApp"), 400);
  });
}

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// `loginUser` below sometimes fails (wrong password).
// Write an async function called `attemptLogin` that:
//   1. Awaits `loginUser()`
//   2. If successful, logs: "Login successful! Welcome, [username]"
//   3. If it fails, catches the error and logs: "Login failed: [error message]"
// Call `attemptLogin()` 4 times to see both outcomes.

function loginUser() {
  return new Promise((resolve, reject) => {
    const success = Math.random() > 0.5;
    setTimeout(() => {
      if (success) resolve({ username: "Toha", role: "QA Engineer" });
      else reject(new Error("Invalid credentials"));
    }, 300);
  });
}

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// You have 3 functions that each return a Promise.
// Write an async function called `setupTest` that:
//   1. Runs ALL THREE at the same time using Promise.all()
//   2. Logs each result on its own line like:
//      "✔ Suite loaded"
//      "✔ Config loaded"
//      "✔ User logged in"
// Call `setupTest()`.

function loadTestSuite() { return new Promise(r => setTimeout(() => r("Suite loaded"), 500)); }
function loadTestConfig() { return new Promise(r => setTimeout(() => r("Config loaded"), 300)); }
function loginTestUser()  { return new Promise(r => setTimeout(() => r("User logged in"), 400)); }

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 4
// ------------------------------------------------------------
// Write an async function called `runWithRetry` that:
//   1. Tries to await `unstableAPI()` up to 3 times
//   2. If it succeeds, logs: "Success: [result]" and stops retrying
//   3. If all 3 attempts fail, logs: "All retries failed"
// Call `runWithRetry()`.
//
// Hint: use a for loop with try/catch inside it.
// This pattern is very common in real Playwright tests.

function unstableAPI() {
  return new Promise((resolve, reject) => {
    const success = Math.random() > 0.7; // fails 70% of the time
    setTimeout(() => {
      if (success) resolve("Data received");
      else reject(new Error("API timeout"));
    }, 200);
  });
}

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 5
// ------------------------------------------------------------
// You have two functions below.
// `getUser` resolves with a user object.
// `getTestsForUser` takes a userId and resolves with that user's tests.
//
// Write an async function called `printUserTests` that:
//   1. Awaits `getUser()` to get the user
//   2. Uses the user's `id` to await `getTestsForUser(id)`
//   3. Logs: "Tests for [user.name]:" then logs the tests array
// Call `printUserTests()`.
//
// NOTE: These must run ONE AFTER THE OTHER (not Promise.all)
// because step 2 depends on the result of step 1.

function getUser() {
  return new Promise(r => setTimeout(() => r({ id: 42, name: "Toha" }), 300));
}

function getTestsForUser(userId) {
  return new Promise(r => setTimeout(() => r([
    "Login Test",
    "Logout Test",
    "Profile Update Test"
  ]), 300));
}

// YOUR CODE HERE




// ============================================================
// BONUS: .then() PROBLEMS
// ============================================================
// These are the same concepts but using .then() instead of await.
// Goal: understand that .then() and await do the same thing.
// ============================================================


// ------------------------------------------------------------
// PROBLEM 6 — .then() basics
// ------------------------------------------------------------
// `fetchBrowserName` returns a Promise.
// Call it using .then() (NOT await) and log:
// "Browser: [name]"

function fetchBrowserName() {
  return new Promise(resolve => setTimeout(() => resolve("chromium"), 300));
}

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 7 — .then() chaining
// ------------------------------------------------------------
// `fetchTestSuite` returns a Promise with a suite name.
// `fetchTestsInSuite` takes a suite name and returns a Promise with tests.
//
// Chain them using .then():
//   fetchTestSuite()
//     .then(suite => fetchTestsInSuite(suite))
//     .then(tests => console.log(tests))
//
// Log: "Suite: [suiteName]" in the first .then()
// Log: the tests array in the second .then()

function fetchTestSuite() {
  return new Promise(r => setTimeout(() => r("Smoke Tests"), 300));
}

function fetchTestsInSuite(suiteName) {
  return new Promise(r => setTimeout(() => r([
    "Login Test",
    "Homepage Test",
    "Search Test"
  ]), 300));
}

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 8 — .then() with .catch()
// ------------------------------------------------------------
// `fetchConfig` randomly fails.
// Call it using .then() and handle the error using .catch()
// If success, log: "Config: [value]"
// If failure, log: "Failed to load config: [error message]"
// Call it 4 times.

function fetchConfig() {
  return new Promise((resolve, reject) => {
    const ok = Math.random() > 0.5;
    setTimeout(() => {
      if (ok) resolve("{ browser: chromium, headless: true }");
      else reject(new Error("Config file not found"));
    }, 200);
  });
}

// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 9 — Convert .then() to await
// ------------------------------------------------------------
// Below is working code using .then()
// Rewrite it as an async function called `getResultAsync`
// that does the exact same thing using await instead.
// Call both and verify they produce the same output.

function fetchResult() {
  return new Promise(r => setTimeout(() => r("Test passed"), 300));
}

// .then() version — already written, do NOT change this
fetchResult()
  .then(result => console.log(`[.then] Result: ${result}`));

// YOUR CODE HERE — async/await version below:



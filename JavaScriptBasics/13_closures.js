// ============================================================
// TOPIC 13: Closures
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 13_closures.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 — Counter via closure
// ------------------------------------------------------------
// Write a function `makeCounter()` that returns an object with
// three methods, all sharing one private `count` variable
// (starts at 0):
//   - increment() -> adds 1 to count
//   - decrement() -> subtracts 1 from count
//   - getValue()  -> returns the current count
// There should be NO way to access `count` directly from outside.
//
// Then:
//   const counter = makeCounter();
//   counter.increment(); counter.increment(); counter.decrement();
//   console.log(counter.getValue()); // should log 1

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 — Test logger with private history
// ------------------------------------------------------------
// Write a function `createTestLogger(testName)` that returns a
// function. Each time you CALL the returned function with a message,
// it should:
//   1. Push the message into a private array (closed over, not global)
//   2. Log: "[testName] Log #N: message"  (N = how many logs so far)
//
// Example:
//   const loginLogger = createTestLogger("Login Test");
//   loginLogger("Opened browser");   // "[Login Test] Log #1: Opened browser"
//   loginLogger("Entered credentials"); // "[Login Test] Log #2: Entered credentials"

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 — var vs let in closures (classic interview question)
// ------------------------------------------------------------
// Create an array called `testFns` with 3 functions inside it, built
// using a loop, where calling testFns[0](), testFns[1](), testFns[2]()
// logs "Test 0", "Test 1", "Test 2" respectively.
// Use `let` in the loop so each function closes over its own index.
// Then call all 3 functions.

const testFns = [];

// YOUR CODE HERE

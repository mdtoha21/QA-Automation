// ============================================================
// TOPIC 14: The `this` Keyword
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 14_this_keyword.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 — Fix the broken `this`
// ------------------------------------------------------------
// The object below has a bug: `getSummary` is an arrow function,
// so `this` does NOT refer to `testSuite` and the log breaks.
// Fix it by changing `getSummary` into a regular method (shorthand
// or `function` keyword) so `this.name` and `this.total` work.

const testSuite = {
  name: "Regression Suite",
  total: 42,
  getSummary: () => {
    return `${this.name} has ${this.total} tests`;
  }
};

// YOUR CODE HERE (rewrite testSuite.getSummary above, then log the result below)

console.log(testSuite.getSummary());


// ------------------------------------------------------------
// PROBLEM 2 — bind()
// ------------------------------------------------------------
// The `runner` object has a method `start` that uses `this.testName`.
// Below, `start` is passed into setTimeout as a plain callback, so it
// loses its `this` binding and will fail.
// Fix it using .bind() WITHOUT changing how setTimeout is called.

const runner = {
  testName: "Checkout Test",
  start() {
    console.log(`Starting: ${this.testName}`);
  }
};

// YOUR CODE HERE
// (create a bound version of runner.start, e.g. `const boundStart = ...`)

setTimeout(boundStart, 100);


// ------------------------------------------------------------
// PROBLEM 3 — call() and apply()
// ------------------------------------------------------------
// You have a function `introduce` and two unrelated objects (NOT
// linked to `introduce` in any way). Use `.call()` to run `introduce`
// with `tester1` as `this`, and `.apply()` to run it with `tester2`
// as `this`. `apply` should pass the extra args as an array.

function introduce(role, years) {
  console.log(`I'm ${this.name}, a ${role} with ${years} years experience.`);
}

const tester1 = { name: "Toha" };
const tester2 = { name: "Alice" };

// YOUR CODE HERE
// Use introduce.call(...) for tester1
// Use introduce.apply(...) for tester2

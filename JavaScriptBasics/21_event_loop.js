// ============================================================
// TOPIC 21: Event Loop & Async Execution Order
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 21_event_loop.js
// ============================================================
// This topic is almost always asked as a "predict the output" question.
// Write your prediction FIRST, then run the file and compare.


// ------------------------------------------------------------
// PROBLEM 1 — Predict the order
// ------------------------------------------------------------
// MY PREDICTION (write the order 1-5 as a comment before running):
//
console.log("1: sync start");

setTimeout(() => {
  console.log("2: setTimeout (macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("3: promise.then (microtask)");
});

console.log("4: sync end");

// YOUR CODE HERE
// (no code needed — just write your prediction in the comment above,
// then run `node 21_event_loop.js` and see if you were right)


// ------------------------------------------------------------
// PROBLEM 2 — Predict the order (with async/await)
// ------------------------------------------------------------
// MY PREDICTION (write the order as a comment before running):

async function asyncFn() {
  console.log("A: inside asyncFn, before await");
  await null;
  console.log("B: inside asyncFn, after await");
}

console.log("C: script start");
asyncFn();
console.log("D: script end");

// YOUR CODE HERE
// (again, just predict in a comment, then run and compare)


// ------------------------------------------------------------
// PROBLEM 3 — Explain it in your own words
// ------------------------------------------------------------
// Write 3-5 sentences (as comments) answering:
//   1. What is the call stack?
//   2. What's the difference between the microtask queue (Promises)
//      and the macrotask/callback queue (setTimeout)?
//   3. Why does a Promise.then() always run BEFORE a setTimeout(fn, 0),
//      even though the setTimeout has a delay of 0ms?

// YOUR ANSWER HERE

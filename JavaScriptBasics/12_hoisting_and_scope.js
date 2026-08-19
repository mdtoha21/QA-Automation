// ============================================================
// TOPIC 12: Hoisting & Scope (var vs let vs const)
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 12_hoisting_and_scope.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 — Predict before you run
// ------------------------------------------------------------
// Below is a function. BEFORE running it, write your prediction
// of what gets logged (and why) as a comment under "MY PREDICTION".
// Then run the file and see if you were right.

function mysteryHoisting() {
  console.log(a);
  var a = 5;
  console.log(a);

  // console.log(b); // <- leave this commented for now
  let b = 10;
  console.log(b);
}

mysteryHoisting();

// MY PREDICTION:
// YOUR CODE HERE (write your prediction as a comment, no code needed)


// ------------------------------------------------------------
// PROBLEM 2 — The classic loop bug
// ------------------------------------------------------------
// The code below is supposed to log the test number 1 second after
// each one "runs", printing "Running test 1", "Running test 2", "Running test 3".
// Instead, because of `var`, it logs "Running test 4" three times.
//
// Fix it WITHOUT changing the setTimeout logic — just change the
// variable declaration so each callback captures the correct value.

for (var i = 1; i <= 3; i++) {
  setTimeout(() => {
    console.log(`Running test ${i}`);
  }, 100);
}

// YOUR CODE HERE
// (rewrite the loop above using the correct keyword so it logs 1, 2, 3)


// ------------------------------------------------------------
// PROBLEM 3 — Temporal Dead Zone (TDZ)
// ------------------------------------------------------------
// Write a function called `checkTDZ` that:
//   1. Tries to console.log a variable `status` BEFORE it is declared
//      with `let` (this should throw a ReferenceError)
//   2. Wrap it in try/catch
//   3. In the catch block, log: "Caught error: [error message]"
// Call `checkTDZ()`.

// YOUR CODE HERE

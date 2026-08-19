// ============================================================
// TOPIC 15: Equality (== vs ===) & Type Coercion
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 15_equality_and_type_coercion.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 — Predict before you run
// ------------------------------------------------------------
// For each line below, write your predicted output (true/false) as
// a comment, THEN uncomment the console.log lines and run the file
// to check yourself.

// 0 == "0"        ->
// 0 === "0"       ->
// null == undefined  ->
// null === undefined ->
// NaN == NaN      ->
// [] == false     ->
// "" == 0         ->

// YOUR CODE HERE
// console.log(0 == "0");
// console.log(0 === "0");
// console.log(null == undefined);
// console.log(null === undefined);
// console.log(NaN == NaN);
// console.log([] == false);
// console.log("" == 0);


// ------------------------------------------------------------
// PROBLEM 2 — Filter out falsy values
// ------------------------------------------------------------
// You have an array of test result values coming from a flaky API.
// Some entries are garbage (0, "", null, undefined, NaN, false).
// Use .filter() with Boolean to return only the truthy/valid entries.

const rawResults = ["passed", 0, "failed", "", null, "passed", undefined, NaN, "skipped", false];

// YOUR CODE HERE
// const cleanResults = ...
// console.log(cleanResults);


// ------------------------------------------------------------
// PROBLEM 3 — Why this matters for assertions
// ------------------------------------------------------------
// Write a function `strictlyEqual(actual, expected)` that returns
// true only if actual and expected are the SAME type AND value
// (like Playwright's expect(actual).toBe(expected) does internally).
// Test it with a few pairs, including one where == would say true
// but === says false (e.g. 5 and "5"), and log each result.

// YOUR CODE HERE

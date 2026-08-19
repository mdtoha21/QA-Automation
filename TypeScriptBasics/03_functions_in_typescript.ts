// ============================================================
// TOPIC 3: Functions in TypeScript
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/03_functions_in_typescript.ts
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Write a function `calculatePassRate` that:
//   - Takes `passed: number` and `total: number`
//   - Returns a number (the pass rate rounded to 1 decimal)
// Give every parameter AND the return value explicit types.
// Call it and log the result.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Write a function `greetTester(name: string, role?: string)` where
// `role` is OPTIONAL. If role is not given, default the greeting to
// use "QA Engineer" inside the function body (don't use a default
// parameter value here — use the optional `?` and handle it
// yourself with a check).
// Call it once with both args and once with only `name`.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Write a function `runTest(testName: string, callback: (status: string) => void): void`
// It should log "Running: [testName]" then call `callback` with the
// string "passed".
// Call `runTest` passing an arrow function callback that logs
// "Callback received! Test status: [status]".
// Notice how the callback's parameter type is already known/checked
// by TypeScript because of the `runTest` signature.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4
// ------------------------------------------------------------
// Define a function TYPE alias `Validator` that describes any
// function taking a `string` and returning a `boolean`.
// Write two functions matching that type: `isNotEmpty` and
// `isValidEmail` (a simple check using `.includes("@")` is fine).
// Store both in an array `validators: Validator[]` and log the
// result of running each one against the string "test@example.com".

// YOUR CODE HERE

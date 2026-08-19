// ============================================================
// TOPIC 1: Types & Annotations
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/01_types_and_annotations.ts
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Declare 3 variables WITH explicit type annotations:
//   - `browserName` (string) = "Chromium"
//   - `timeoutMs` (number) = 30000
//   - `isHeadless` (boolean) = true
// Log them in a single template literal.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Declare an array called `supportedBrowsers` that can ONLY hold
// strings, using the `string[]` syntax. Add "chromium", "firefox",
// "webkit" to it and log it.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Declare a TUPLE called `testResult` where:
//   - index 0 is the test name (string)
//   - index 1 is whether it passed (boolean)
//   - index 2 is the duration in ms (number)
// e.g. ["Login Test", true, 1234]
// Log a message using all 3 values.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4
// ------------------------------------------------------------
// You're given a function `parseConfig` that returns `any` because
// the config shape is unknown until runtime. Change the return type
// annotation from `any` to `unknown`, then try to log
// `config.toUpperCase()` directly — notice TypeScript now blocks it.
// Fix it by first narrowing with `typeof config === "string"` before
// calling `.toUpperCase()`.

function parseConfig(raw: string): unknown {
  return JSON.parse(raw);
}

// YOUR CODE HERE
// const config = parseConfig('"headless"');


// ------------------------------------------------------------
// PROBLEM 5
// ------------------------------------------------------------
// Declare a variable `status` and assign it the literal type
// "passed" | "failed" | "skipped" (a union of string literals,
// not just `string`). Assign it "passed", then try (in a comment)
// assigning it "broken" to see the type error TypeScript gives you.

// YOUR CODE HERE

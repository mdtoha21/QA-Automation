// ============================================================
// TOPIC 9: Async/Await with Types
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/09_async_typescript.ts
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Write an async function `fetchTestStatus(id: number): Promise<string>`
// that (without any real network call) waits 100ms using a Promise
// + setTimeout, then resolves with "passed".
// Call it with `await` inside an `async function main()` at the
// bottom of the file (see the pattern already set up below) and
// log the result.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 (typed rejection / try-catch)
// ------------------------------------------------------------
// Write an async function `runTestSuite(shouldFail: boolean): Promise<string>`
// that rejects with `new Error("Suite failed")` if `shouldFail` is
// true, otherwise resolves with "Suite passed".
// In `main()`, call it inside a try/catch: log the resolved value on
// success, or `(error as Error).message` in the catch block.
// Notice why the cast to `Error` is needed — `catch` variables are
// typed `unknown` by default in strict TypeScript.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 (typed Promise.all)
// ------------------------------------------------------------
// Write an async function `checkHealth(name: string): Promise<{ name: string; healthy: boolean }>`
// that resolves immediately with `{ name, healthy: true }`.
// In `main()`, use `Promise.all` to run it for three service names
// at once, and log the array of results. Note the inferred type of
// the resulting array.

// YOUR CODE HERE


async function main(): Promise<void> {
  // Call your Problem 1-3 functions from here.
  // YOUR CODE HERE
}

main();

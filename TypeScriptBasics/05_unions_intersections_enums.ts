// ============================================================
// TOPIC 5: Unions, Intersections & Enums
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/05_unions_intersections_enums.ts
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Write a function `formatId(id: string | number): string` that
// returns `id` as a string (hint: template literal or `String(id)`
// both work). Call it once with a number and once with a string.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Create an `enum BrowserType` with members `Chromium`, `Firefox`,
// `Webkit`. Write a function `launchBrowser(browser: BrowserType): string`
// that returns "Launching [browser]". Call it with each enum member.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Without using `enum`, recreate the same idea using a literal
// union type: `type Environment = "dev" | "staging" | "prod"`.
// Write a function `getBaseUrl(env: Environment): string` that
// returns a different hardcoded URL string per environment (use an
// if/else or switch — a switch is a good place to notice TypeScript
// can warn you if you forget a case).

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4 (discriminated union)
// ------------------------------------------------------------
// Define two interfaces:
//   `interface Success { status: "success"; data: string }`
//   `interface Failure { status: "failure"; error: string }`
// Define `type ApiResult = Success | Failure`.
// Write a function `handleResult(result: ApiResult): string` that
// checks `result.status` and returns "Data: [data]" for success or
// "Error: [error]" for failure. Notice TypeScript only lets you
// access `.data` inside the branch where `status === "success"`.
// Call it with one of each.

// YOUR CODE HERE

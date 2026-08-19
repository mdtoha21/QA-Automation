// ============================================================
// TOPIC 2: Interfaces & Type Aliases
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/02_interfaces_and_type_aliases.ts
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Define an interface `TestCase` with:
//   - id: number
//   - name: string
//   - priority: "low" | "medium" | "high"
//   - tags?: string[]   (optional property)
// Then create an object `loginTest` that matches the interface,
// without the optional `tags` property, and log it.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Add a `readonly` property `createdAt: string` to a NEW interface
// `AuditedTestCase` that extends `TestCase` from Problem 1.
// Create an object of type `AuditedTestCase`, then try (in a
// comment) reassigning `createdAt` afterwards to see the error.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Define a `type` alias (not an interface) called `TestStatus`
// that is the union "passed" | "failed" | "skipped" | "blocked".
// Define a function `logStatus(status: TestStatus): void` that
// logs "Status: [status]". Call it with a valid status.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4
// ------------------------------------------------------------
// Define two interfaces: `Named { name: string }` and
// `Timed { durationMs: number }`.
// Define a type alias `TestRun` that is the INTERSECTION
// (`Named & Timed`) of both, plus its own `passed: boolean`.
// Create a `TestRun` object and log a summary sentence built from
// all of its fields.

// YOUR CODE HERE

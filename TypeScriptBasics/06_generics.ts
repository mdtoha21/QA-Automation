// ============================================================
// TOPIC 6: Generics
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/06_generics.ts
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Write a generic function `getFirstElement<T>(items: T[]): T`
// that returns the first item of any array, fully typed (no `any`).
// Call it with a `string[]` and with a `number[]` and log both
// results, noticing TypeScript infers `T` automatically each time.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Write a generic interface `ApiResponse<T>` with:
//   - success: boolean
//   - data: T
// Create two objects: one `ApiResponse<string>` and one
// `ApiResponse<{ id: number; name: string }>`. Log both.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 (generic constraint)
// ------------------------------------------------------------
// Write a generic function `logLength<T extends { length: number }>(item: T): void`
// that logs "Length: [item.length]". The constraint means it should
// work for strings and arrays (both have `.length`) but calling it
// with a number should fail to compile — try that in a comment to
// confirm the error.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4 (generic class)
// ------------------------------------------------------------
// Write a generic class `Stack<T>` with:
//   - a private array `items: T[]`
//   - `push(item: T): void`
//   - `pop(): T | undefined`
//   - `peek(): T | undefined`
// Create a `Stack<string>` instance, push a couple of test names
// onto it, pop one off, and log the result.

// YOUR CODE HERE

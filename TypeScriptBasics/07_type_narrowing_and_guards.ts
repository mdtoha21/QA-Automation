// ============================================================
// TOPIC 7: Type Narrowing & Type Guards
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/07_type_narrowing_and_guards.ts
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 (typeof narrowing)
// ------------------------------------------------------------
// Write a function `describeValue(value: string | number): string`
// that uses a `typeof` check to return "String: [value]" if it's a
// string, or "Number: [value]" if it's a number.
// Call it with both a string and a number.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 (instanceof narrowing)
// ------------------------------------------------------------
// Create two simple classes, `ApiError` and `TimeoutError`, each
// with a `message: string` property set via constructor.
// Write a function `handleError(err: ApiError | TimeoutError): string`
// that uses `instanceof` to return a different message depending on
// which error type it is. Call it with one of each.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 ("in" narrowing)
// ------------------------------------------------------------
// Define two interfaces:
//   `interface Dog { bark(): string }`
//   `interface Cat { meow(): string }`
// Write a function `makeSound(animal: Dog | Cat): string` that uses
// the `in` operator (e.g. `"bark" in animal`) to figure out which
// interface it has, then calls the right method.
// Create one object of each shape (with an inline method) and call
// `makeSound` on both.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4 (custom type guard)
// ------------------------------------------------------------
// Define an interface `TestCase { name: string; passed: boolean }`.
// Write a custom type guard function:
//   `function isTestCase(value: unknown): value is TestCase`
// that checks `value` is a non-null object with `name` (string) and
// `passed` (boolean) properties.
// Write a function `processUnknown(value: unknown): void` that
// uses `isTestCase` to narrow `value`, then logs
// "[name]: [passed]" only if it passes the guard, otherwise logs
// "Not a valid test case".
// Call `processUnknown` once with a valid TestCase-shaped object and
// once with something else (like a string).

// YOUR CODE HERE

// ============================================================
// TOPIC 4: Classes & OOP in TypeScript
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/04_classes_and_oop.ts
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Create a class `TestReport` with:
//   - a `public` property `name: string`
//   - a `private` property `_results: string[]` initialized to []
//   - a constructor that takes `name` and assigns it
//   - a public method `addResult(result: string): void` that
//     pushes to `_results`
//   - a public method `summary(): string` that returns
//     "[name]: X result(s)" where X is `_results.length`
// Create an instance, add 2 results, and log the summary.
// Try (in a comment) accessing `report._results` from outside the
// class to see the private-access error.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Create a class `Locator` with a `readonly selector: string` set
// via the constructor. Add a method `describe(): string` that
// returns "Locator for: [selector]".
// Try (in a comment) reassigning `.selector` after construction to
// see the readonly error.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Define an interface `Runnable` with a single method
// `run(): void`.
// Create a class `SmokeTest implements Runnable` that logs
// "Running smoke test..." inside `run()`.
// Create an instance and call `.run()`.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4
// ------------------------------------------------------------
// Create an `abstract class BasePage` with:
//   - a `protected url: string` set via constructor
//   - an abstract method `open(): string` (no body — subclasses
//     must implement it)
//   - a concrete method `getUrl(): string` that returns `this.url`
// Create a class `LoginPage extends BasePage` that implements
// `open()` to return "Opening [url]".
// Instantiate `LoginPage` and log both `.open()` and `.getUrl()`.
// Try (in a comment) doing `new BasePage(...)` directly to see why
// abstract classes can't be instantiated.

// YOUR CODE HERE

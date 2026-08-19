// ============================================================
// TOPIC 18: Classes & OOP
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 18_classes_and_oop.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 — Basic class
// ------------------------------------------------------------
// Create a class `TestCase` with:
//   - constructor(name, status) that sets this.name and this.status
//   - a method run() that logs: "Running [name]... Result: [status]"
//   - a STATIC method describe() that logs:
//     "TestCase class: represents a single automated test"
//     (static methods are called on the class itself, not an instance)
//
// Then create an instance and call both run() and TestCase.describe().

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 — Inheritance with super()
// ------------------------------------------------------------
// Create a class `APITestCase` that EXTENDS `TestCase`:
//   - constructor(name, status, endpoint) — call super() for name/status,
//     then set this.endpoint
//   - override run() to call the parent's run() first (super.run()),
//     THEN also log: "Hit endpoint: [endpoint]"
//
// Create an instance and call run().

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 — Getters and setters
// ------------------------------------------------------------
// Create a class `TestSuite` with:
//   - constructor(name) sets this.name and a private array this._tests = []
//   - a method addTest(testCase) that pushes into _tests
//   - a GETTER `passRate` that returns the % of tests in _tests with
//     status "passed", rounded to 1 decimal (0 if no tests)
//
// Create a TestSuite, add 4 TestCase instances (mix of passed/failed),
// then log suite.passRate (accessed like a property, no parentheses).

// YOUR CODE HERE

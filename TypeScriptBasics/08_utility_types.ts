// ============================================================
// TOPIC 8: Utility Types
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/08_utility_types.ts
// ============================================================

interface TestCase {
  id: number;
  name: string;
  priority: "low" | "medium" | "high";
  tags: string[];
}

// ------------------------------------------------------------
// PROBLEM 1 (Partial)
// ------------------------------------------------------------
// Write a function `updateTestCase(base: TestCase, changes: Partial<TestCase>): TestCase`
// that returns a NEW object merging `base` and `changes` (hint:
// object spread `{ ...base, ...changes }`).
// Create a base TestCase, call the function passing only a
// `priority` change, and log the result.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 (Pick / Omit)
// ------------------------------------------------------------
// Using `Pick`, define a type `TestCaseSummary` with only `id` and
// `name` from `TestCase`.
// Using `Omit`, define a type `NewTestCaseInput` that is `TestCase`
// without the `id` field (since it'll be auto-generated).
// Create one object of each type and log them.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 (Record)
// ------------------------------------------------------------
// Using `Record`, define a type `TestResultsByEnv` that maps
// environment name (string) to a boolean (whether all tests passed
// in that environment). Create an object of this type with entries
// for "dev", "staging", and "prod", then log it.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4 (Readonly / ReturnType)
// ------------------------------------------------------------
// Using `Readonly<TestCase>`, create a frozen test case object and
// try (in a comment) mutating one of its fields to see the error.
//
// Then write a small function `buildTestCase(): TestCase` that
// returns a hardcoded TestCase object, and define a type alias
// `BuiltTestCase` using `ReturnType<typeof buildTestCase>` — log
// `typeof` a variable declared with that type to confirm it matches
// `TestCase`.

// YOUR CODE HERE

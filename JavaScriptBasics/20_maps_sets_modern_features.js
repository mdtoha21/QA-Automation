// ============================================================
// TOPIC 20: Map, Set, Optional Chaining (?.), Nullish Coalescing (??)
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 20_maps_sets_modern_features.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1 — Set: remove duplicates
// ------------------------------------------------------------
// `ranTests` has duplicate test names (re-runs). Use a Set to get a
// new array `uniqueTests` with duplicates removed, preserving order.
// Log `uniqueTests`.

const ranTests = ["Login", "Checkout", "Login", "Search", "Checkout", "Cart"];

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 — Map: results keyed by id
// ------------------------------------------------------------
// Create a Map called `resultsById` where each entry is
// testId -> status, using the array below. Then:
//   1. Log the status for testId 102 using .get()
//   2. Loop over the Map with for...of and log "[id]: [status]" for each
//   3. Log resultsById.size

const rawResults = [
  { id: 101, status: "passed" },
  { id: 102, status: "failed" },
  { id: 103, status: "passed" }
];

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 — Optional chaining & nullish coalescing
// ------------------------------------------------------------
// `apiResponse` simulates a real (messy) API response — some nested
// fields are missing. WITHOUT using if-checks or && chains, use ?.
// and ?? to safely log:
//   1. The user's city: response.data.user.address.city, or "Unknown"
//      if missing
//   2. The number of retries: response.meta.retries, but if it's 0,
//      it should STILL show 0 (not the fallback) — only fall back to
//      3 if retries is null/undefined. This is exactly why ?? is
//      used instead of ||.

const apiResponse = {
  data: { user: { name: "Toha" } }, // no address at all
  meta: { retries: 0 }
};

// YOUR CODE HERE

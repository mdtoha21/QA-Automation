// ============================================================
// TOPIC 10: TypeScript + Playwright
// ============================================================
// This is where it pays off: Playwright is written in and for
// TypeScript, so everything from Topics 1-9 shows up directly in
// your actual QA automation code.
//
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: npx tsx TypeScriptBasics/10_typescript_with_playwright.ts
// (This file only imports types, it does not launch a real browser.)
// ============================================================

import type { Page, Locator } from "@playwright/test";

// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Write a function `getUsernameInput(page: Page): Locator` that
// returns `page.locator("#username")`.
// You can't run a real browser here, so just write the function —
// the point is getting the parameter/return TYPES right
// (`Page` in, `Locator` out) and having it compile cleanly.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 2 (a typed Page Object class)
// ------------------------------------------------------------
// Create a class `LoginPage` with:
//   - a `private readonly page: Page` set via constructor
//   - a `private readonly usernameInput: Locator` and
//     `private readonly passwordInput: Locator`, both initialized
//     in the constructor using `page.locator(...)`
//   - an async method `login(username: string, password: string): Promise<void>`
//     that fills both inputs then clicks a `page.locator("#submit")`
// You don't need to instantiate this (no real `Page` available
// here) — focus on getting every property and method fully typed.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 3 (typing test data)
// ------------------------------------------------------------
// Define an interface `LoginCredentials` with `username: string`
// and `password: string`.
// Write a function `buildCredentials(env: "dev" | "staging" | "prod"): LoginCredentials`
// that returns different hardcoded credentials per environment
// (a switch statement is fine).
// Call it for one environment and log the result.

// YOUR CODE HERE


// ------------------------------------------------------------
// PROBLEM 4 (typed helper used across tests)
// ------------------------------------------------------------
// Write a function
//   `async function expectVisibleAndClick(locator: Locator): Promise<void>`
// that awaits `locator.waitFor({ state: "visible" })` then
// `locator.click()`.
// This is the kind of small typed helper you'd import into real
// Playwright test files once you start writing `.spec.ts` tests
// instead of `.spec.js`.

// YOUR CODE HERE

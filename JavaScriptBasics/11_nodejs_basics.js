// ============================================================
// TOPIC 11: Basic Node.js
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 11_nodejs_basics.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// Use the built-in `path` module (already imported below).
// 1. Join the segments "tests", "login", "login.spec.js"
//    into a proper file path using `path.join()` and log it
// 2. Get just the file name (basename) from the full path
//    "/Users/toha/project/tests/login.spec.js" and log it
// 3. Get just the directory name from the same path and log it

const path = require("path");

// 1. Join path:
// YOUR CODE HERE

// 2. Basename:
// YOUR CODE HERE

// 3. Directory name:
// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// Use the built-in `fs` module (already imported below) to:
// 1. Write a file called "test-output.txt" in the same folder
//    as this file. Write this content to it:
//    "Test run completed.\nTotal: 5 | Passed: 4 | Failed: 1"
//    Use fs.writeFileSync()
// 2. Read it back using fs.readFileSync() and log the content

const fs = require("fs");

// 1. Write file:
// YOUR CODE HERE

// 2. Read file back:
// YOUR CODE HERE




// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// Node.js has a global object called `process`.
// 1. Log the current Node.js version using process.version
// 2. Log the current working directory using process.cwd()
// 3. Log all command-line arguments using process.argv
//    Then run the file like this:
//    node 11_nodejs_basics.js hello world
//    and observe what process.argv contains.

// YOUR CODE HERE



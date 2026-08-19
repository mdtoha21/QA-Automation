// ============================================================
// TOPIC 9: Working with JSON
// ============================================================
// Instructions: Read each problem carefully.
// Write your code ONLY in the space marked: // YOUR CODE HERE
// Do NOT change anything outside of those sections.
// Run with: node 09_json.js
// ============================================================


// ------------------------------------------------------------
// PROBLEM 1
// ------------------------------------------------------------
// You received this JSON string from an API response.
// 1. Parse it into a JavaScript object using JSON.parse()
// 2. Log the `testName` property
// 3. Log the `status` property
// 4. Log the first item in the `steps` array

//const jsonString = '{"testName":"Login Test","status":"passed","steps":["Open browser","Go to login page","Enter credentials","Click submit"]}';

// YOUR CODE HERE

//const result=JSON.parse(jsonString);

//console.log(result.testName);
//console.log(result.steps[2]);



// ------------------------------------------------------------
// PROBLEM 2
// ------------------------------------------------------------
// You have a JavaScript object below representing test config.
// 1. Convert it to a JSON string using JSON.stringify()
// 2. Log the raw JSON string
// 3. Log it again but FORMATTED (pretty-printed) with 2-space indent
//    Hint: JSON.stringify(obj, null, 2)

const config = {
  browser: "chromium",
  headless: true,
  timeout: 30000,
  baseUrl: "https://example.com"
};

// YOUR CODE HERE


const jsonstring=JSON.stringify(config);

console.log(jsonstring);


// ------------------------------------------------------------
// PROBLEM 3
// ------------------------------------------------------------
// You have an array of test result objects below (as a JS object).
// 1. Convert the whole array to a JSON string
// 2. Parse it BACK into a new JavaScript array called `parsedResults`
// 3. Use `.filter()` on `parsedResults` to get only failed tests
// 4. Log the failed tests

const testResults = [
  { id: 1, name: "Login Test",   status: "passed" },
  { id: 2, name: "Signup Test",  status: "failed" },
  { id: 3, name: "Search Test",  status: "passed" },
  { id: 4, name: "Payment Test", status: "failed" },
];

// YOUR CODE HERE

const jsonString=JSON.stringify(testResults);

const parsedResults=JSON.parse(jsonString);

const failedTests=parsedResults.filter(t => t.status=="passed");
console.log("Failed Tests:", failedTests);



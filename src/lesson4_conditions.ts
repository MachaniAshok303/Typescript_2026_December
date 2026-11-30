/*
lesson4_conditions.ts
const statusCode: number = 200;
const responseTimeMs: number = 450;

if (statusCode === 200 && responseTimeMs < 1000) {
    console.log("PASS: Page loaded quickly!");
} else if (statusCode === 200) {
    console.log("WARNING: Page loaded, but too slowly.");
} else {
    console.log(`FAIL: Unexpected status code ${statusCode}`);
}


Lesson 4: Conditions (if / else if / else)


1. Where We Use It in Automation

• Handling Popups/Banners: "If a cookie consent banner appears on the page, click 'Accept'; otherwise, continue the test."
• Environment Checks: "If the test runs on QA, use QA credentials; else if it runs on Staging, use Staging credentials."
• Custom Validations: Checking status codes, error messages, or user permissions before deciding the next test step.

2. Syntax

typescript
if (condition1) {
    // Code runs when condition1 is true
} else if (condition2) {
    // Code runs when condition1 is false AND condition2 is true
} else {
    // Code runs when ALL conditions above are false
}
Use code with caution.

3. 📋 VS Code Quick-Recap Note (Copy & Paste at Top of Your File)

typescript
/*
=========================================================
LESSON 4: CONDITIONS (IF / ELSE IF / ELSE) - QUICK NOTES
=========================================================
1. WHERE WE USE IT:
   - Clicking optional popups ("If cookie banner is visible, close it")
   - Switching URLs/credentials by environment (QA vs Staging)
   - Checking API status codes or custom pass/fail rules

2. SYNTAX:
   if (condition1) {
       // runs if true
   } else if (condition2) {
       // runs if condition1 is false, condition2 is true
   } else {
       // fallback if nothing above matched
   }

3. LOGICAL OPERATORS:
   &&  (AND) -> Both must be true   (a === 1 && b === 2)
   ||  (OR)  -> Either can be true  (role === "admin" || role === "qa")
   !   (NOT) -> Reverses true/false (!isBlocked)

4. COMMON MISTAKES:
   - Never put a semicolon right after if (...) -> if (x === 1); { ... } ❌
   - Always use === (not =) inside conditions.
=========================================================

Use code with caution.

4. Code Example & Breakdown

typescript
const statusCode: number = 200;
const responseTimeMs: number = 450;

if (statusCode === 200 && responseTimeMs < 1000) {
    console.log("PASS: Page loaded quickly!");
} else if (statusCode === 200) {
    console.log("WARNING: Page loaded, but too slowly.");
} else {
    console.log(`FAIL: Unexpected status code ${statusCode}`);
}
Use code with caution.
• if (statusCode === 200 && responseTimeMs < 1000): Checks if both conditions are true. Since 200 === 200 (true) AND 450 < 1000 (true), this block runs and prints "PASS: Page loaded quickly!".
• else if (statusCode === 200): Skipped because the first if already matched. (It would only run if statusCode was 200 and responseTimeMs was 1000 or higher.)
• else: Skipped. Only runs if statusCode was not 200 (e.g., 404 or 500).

*/

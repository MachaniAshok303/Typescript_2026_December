
/*
========================================================
TYPESCRIPT NOTES: let vs const
========================================================

1. WHAT ARE let AND const?

Both let and const are used to declare variables.

A variable is a named storage location used to
store information in a program.

let   -> Allows reassignment (value can change).
const -> Does not allow reassignment (fixed assignment).


========================================================
2. let - VARIABLE REASSIGNMENT ALLOWED
========================================================

- Use let when a variable needs to be updated.
- A let variable can be reassigned after declaration.
- Initial value is optional.
- Cannot redeclare the same variable in the same scope.

Example:

let accountBalance = 1000;

console.log(accountBalance); // 1000

accountBalance = 2000;        // Reassignment

console.log(accountBalance); // 2000


========================================================
3. const - VARIABLE REASSIGNMENT NOT ALLOWED
========================================================

- Use const when a variable should not be reassigned.
- A const variable must be initialized during declaration.
- Cannot assign a new value after declaration.
- Cannot redeclare the same variable in the same scope.

Example:

const bankName = "HDFC Bank";

console.log(bankName); // HDFC Bank

// bankName = "SBI";   // ERROR: Cannot reassign const


========================================================
4. DIFFERENCE BETWEEN let AND const
========================================================

Feature                 let             const
------------------------------------------------
Declare variable        Yes             Yes
Initial value required  No              Yes
Reassignment allowed    Yes             No
Redeclaration           No              No
Block scope             Yes             Yes

IMPORTANT:
Both let and const are block-scoped.


========================================================
5. DECLARATION VS REASSIGNMENT
========================================================

Declaration:
Creating a new variable.

let customerName = "Ashok";

Reassignment:
Updating an existing variable.

customerName = "Rahul";

// Do not use let again when reassigning.

Correct:
let balance = 1000;
balance = 2000;

Incorrect:
let balance = 1000;
let balance = 2000; // Redeclaration error


========================================================
6. TYPESCRIPT TYPE CHECKING
========================================================

TypeScript infers the variable type from its initial value.

Example:

let accountBalance = 1000;

accountBalance = 2000;       // Valid
// accountBalance = "Hello"; // Type error

TypeScript understands accountBalance as a number.

NOTE:
Changing a value and changing its data type are
two different things.


========================================================
7. CONST WITH ARRAYS AND OBJECTS
========================================================

IMPORTANT:
const prevents reassignment of the variable.
It does NOT automatically make array/object contents
immutable.

ARRAY EXAMPLE:

const browsers = ["Chrome", "Firefox"];

browsers.push("Edge"); // Allowed

// browsers = ["Safari"]; // Error: Reassignment

OBJECT EXAMPLE:

const customer = {
    name: "Ashok",
    balance: 1000
};

customer.balance = 2000; // Allowed

// customer = { name: "Rahul", balance: 5000 };
// Error: Reassignment


========================================================
8. BLOCK SCOPE
========================================================

Both let and const are block-scoped.

A block is generally represented by { }.

Example:

if (true) {
    let username = "Ashok";
    const bank = "HDFC";

    console.log(username); // Allowed
    console.log(bank);     // Allowed
}

// console.log(username); // Error: Out of scope
// console.log(bank);     // Error: Out of scope


========================================================
9. WHEN TO USE let AND const?
========================================================

USE const:
- Fixed test data
- Application URLs
- Usernames and passwords
- Expected results
- Browser names
- Values that should not be reassigned

USE let:
- Login attempt count
- Account balance when updating the variable
- Test execution status
- Retry count
- Values that need reassignment

Examples:

const applicationUrl = "https://example.com";
const username = "ashok123";
const expectedTitle = "Dashboard";

let loginAttempts = 0;
let accountBalance = 1000;
let testStatus = "Not Started";


========================================================
10. BEST PRACTICE
========================================================

Use const by default.

Use let only when reassignment is required.

Golden Rule:

const first, let when needed.

This makes code easier to understand, maintain
and debug.


========================================================
11. COMMON BEGINNER MISTAKES
========================================================

Mistake 1: Reassigning const

const name = "Ashok";
name = "Rahul"; // Error

Mistake 2: Declaring const without initialization

const bankName; // Error

Mistake 3: Redeclaring let

let balance = 1000;
let balance = 2000; // Error

Mistake 4: Thinking const makes arrays immutable

const numbers = [10, 20];
numbers.push(30); // Allowed


========================================================
12. QUICK REVISION
========================================================

let    -> Value can be reassigned.
const  -> Value cannot be reassigned.
scope  -> Where a variable can be accessed.
block  -> Code enclosed within { }.
declare -> Create a variable.
assign  -> Give a variable a value.
reassign -> Give an existing variable a new value.

========================================================
END OF NOTES
========================================================
*/
/*
BLOCK SCOPE - TYPESCRIPT

1. What is block scope?
A variable can only be accessed inside the block
where it was declared.

2. What is a block?
A section of code enclosed within curly braces { }.

3. Which variables follow block scope?
- let
- const

4. Example:

{
    let name = "Ashok";
    const bank = "HDFC";

    console.log(name); // Works
    console.log(bank); // Works
}

console.log(name); // Error
console.log(bank); // Error

5. Where do we find blocks?
- if / else
- for / while loops
- Functions
- Classes
- Playwright test callbacks

6. Important rule:
Variables declared with let and const inside a block
cannot be accessed outside that block.

Remember:
BLOCK SCOPE = ACCESSIBLE ONLY INSIDE ITS BLOCK.
*/


let name2 ;
name2 = "John Doe"
console.log(name2);

/*
Yes. above concept is TYPE INFERENCE (Declaring is Optional in Type script)
 In TypeScript, you can write code without explicitly declaring the data type. TypeScript can automatically identify the type from the assigned value. This is called Type Inference.
*/

let pincode ;
pincode = 518567
console.log(pincode);
pincode="Hyderbad"
console.log(pincode);

/*
TypeScript decides a variable's type in three ways:

Code	What TypeScript Does	Result
let pincode = 518567;
	Infers number from the initial value	Reassigning to "Hyderabad" causes an error.
let pincode: number;
	Enforces number from your type annotation	Reassigning to "Hyderabad" causes an error.
let pincode;
	Defaults to any (no value & no type given)	Reassigning to anything is allowed (unless noImplicitAny is enabled).

*/


/*
Test your understanding by writing a small test-execution tracker script:
1. Declare a const named applicationName set to "Flipkart".
2. Declare a let named currentAttempt explicitly typed as number (do not assign a value on the declaration line).
3. On the next line, assign currentAttempt = 1.
4. Print: Testing Flipkart - Attempt 1 using backticks (`).
5. Reassign currentAttempt to 2 and print: Testing Flipkart - Attempt 2.
6. (Optional experiment) Try reassigning applicationName = "Amazon" to verify the compiler error, then comment it ou
*/

const applicationName:string="Amazon";


/*

always declare a value while using const 
evene in const if you declare type and in next line if you assign value it throws error by default in first line its undefined

Spot on! You summarized the exact rule perfectly.
Even if you add a type annotation like const applicationName: string;, TypeScript treats a declaration without = as initially undefined, which immediately breaks const's rule against changing values.

Your Golden Rule for const vs. let

• const: Must always have = value on the very first line (const app = "Flipkart";).
• let: Can be declared with a : type first (let attempt: number;) and given a value on a later line (attempt = 1;).
*/

let currentAttempt:number;
currentAttempt=1;
console.log("Testing Flipkart - Attempt"+currentAttempt);
currentAttempt=currentAttempt+1;
console.log("Testing Flipkart - Attempt"+currentAttempt);
console.log(`testing Attempt${currentAttempt}`);


//using back ticks `` and ${addthe message inside block}

currentAttempt = 1;
console.log(`Testing ${applicationName} - Attempt ${currentAttempt}`);

currentAttempt = currentAttempt + 1; // Or simply: currentAttempt++;
console.log(`Testing ${applicationName} - Attempt ${currentAttempt}`);



// 66. Write an if...else if...else statement that categorizes a user: "Director" logs "View Only", "Manager" logs "Full Access", all others log "No Access".

if (userRole === "Director") {
  console.log("View Only");
} else if (userRole === "Manager") {
  console.log("Full Access");
} else {
  console.log("No Access");
}

// 67. How do you combine multiple conditions in a single if statement?

//You combine multiple conditions in a single if statement using logical operators:

//AND (&&) → all conditions must be true

 //OR (||) → at least one condition must be true

// NOT (!) → reverses a condition

//Examples
//AND (&&)
if (age >= 18 && hasID) {
  console.log("Entry allowed");
}

//OR (||)
if (role === "Manager" || role === "Director") {
  console.log("Access granted");
}

// NOT (!)
if (!isBanned) {
  console.log("User can post");
}
// 68. Write an if statement using && that checks if both dealerName.length >= 2 AND tonnage >= 1000 are true.

if (dealerName.length >= 2 && tonnage >= 1000) {
  console.log("Valid dealer and sufficient tonnage");
}

// 69. Write code that uses the OR operator to check if produceType is either "Beans" OR "Maize".
if (produceType === "Beans" || produceType === "Maize") {
  console.log("Accepted produce type");
}
else{
    console.log("Produce type not available")
}

// 70. What happens if you forget to use && or || when checking multiple conditions?
// If you forget to use && or || when checking multiple conditions, JavaScript will not evaluate them as separate conditions.

// The expression may produce unexpected results or syntax errors.

// Only the first value will be considered in many cases, because JS evaluates expressions left to right.

// example
let a = 5, b = 10;

if (a > 0 b > 0) { //q
//  SyntaxError
  console.log("Both are positive");
}

if (a > 0 && b > 0) { // ✅
  console.log("Both are positive");
}


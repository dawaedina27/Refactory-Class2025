// 61. What does an if statement do?
// It checks if the condition is true then it will execute a block of code
// It evaluates the condition (else)

// 62. Write an if statement that logs "Access Granted" if userRole equals "Manager".

let userRole = " ";
if (userRole === "Manager") {
  console.log("Access Granted");
}
else{
    console.log("Access Denied")
}

// 63. What is the purpose of the else block in an if...else statement?

// It provides an alternative block of code
// 64. Write an if...else statement that checks if availableStock >= 500. If true, log "Sale Approved"; otherwise, log "Out of Stock".

let availableStock = 300;

if (availableStock >= 500) {
  console.log("Sale Approved");
} else {
  console.log("Out of Stock");
}
// 65. When would you use an if...else if...else chain?
//You use an if...else if...else chain when you need to check multiple conditions in sequence and execute different code for each condition.
if (score >= 90) {
  console.log("A grade");
} else if (score >= 75) {
  console.log("B grade");
} else if (score >= 50) {
  console.log("C grade");
} else {
  console.log("Fail");
}

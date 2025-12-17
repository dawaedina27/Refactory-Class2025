// 57. How do you create a new Date object representing the current date and time?

const now = new Date();
console.log(now);
// 58. What method retrieves the current year from a Date object?

let retrieves = new Date()
console.log(retrieves.getFullYear())
// 59. What does .getMonth() return for January?
// let janDate = new Date("2025-01-01")
// let janDate1 = new Date("2025-02-01")
// console.log("Month Index:", janDate.getMonth())
// console.log("Month Index:", janDate1.getMonth())

//It returns 0.

// function getMonthName(){
//  const months =  ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"]
// return months[Date.getMonthName()]                            

// }
// console.log("",getMonth)

// (JavaScript months are zero-indexed: January = 0, December = 11.)


const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const date = new Date();
const monthIndex = date.getMonth();
const monthName = monthNames[monthIndex];

console.log(monthIndex, monthName);
// 60. Write code to get the current day of the month from a Date object called today.
             
let today = new Date();
console.log("Current Date of the Month is: ", today.getDate())
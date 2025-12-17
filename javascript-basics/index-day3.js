let costOfRice = 3000
let customersMoney = 3000
let isReturningCustomer = true

let canPayForRice = customersMoney >= costOfRice && isReturningCustomer;
console.log(canPayForRice);


let canPayForBeans =3500
let customersMoney1 =2000
let isUgandanShillings = true


// let canPayForRice = customersMoney >= 
// let canPayForAllBeans = ()


// NOT Operator
let isLoggedin = true

console.log(!isLoggedin)
if(!isLoggedin){
    console.log("Please log in now, you are going to be redirected")

}
else{
    console.log("You are not loggedin")
}


let date = new Date
console.log(date)

let date1 = new Date
console.log(date1.toLocaleString());

let date3 = new Date("2025-01-03")
console.log(date.toDateString())

console.log(date.getTime)// Returns the stored time value in milliseconds since midnight, January 1, 1970 UTC

let shouldCallCustomer = daysPassed >= 10

if(shouldCallCustomer){
    
}
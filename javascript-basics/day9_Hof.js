// higher order functions

//Normal/ordinary functions
function greet(){
return "Hello!"
}

//Higher Ordinary Function
function execute(action){
   console.log(action())
}

// execute(greet)


let produce = ["Beans", "Maize", "Rice", "Tomatoes"]

produce.forEach((product,i)=>{
   console.log(`${product} is index number ${i}`)

})

let emails = [
   "hana@student.refactory.academy",
   "odongo@student.refactory.academy", 
   "ismail@student.refactory.academy",
   "audry@student.refactory.academy"]

function sendMail(emailAdres){
   //implement your for send emails

   console.log(`Email was successfully sent to ${emailAdres}`)
}

emails.forEach((email)=>{
   sendMail(email)
})

//array of objects
//Using Map Method

emails.map((email)=>{
   sendMail(email)
})

let capitalisedEmails = emails.map((email)=>{
   return email.toUpperCase //returns a value in uppercase
})

console.log(emails)
console.log(capitalisedEmails)


let ages = [23, 12, 43, 23, 1, 4, 534, 23, 43, 12, 23, 54, 21]
let filterAges = ages.filter((age)=>age<=25)

let sales = [
   {customerName : "simon", isCreditSale : true, amount :10_000},
   {customerName : "Alain", isCreditSale : true, amount :15_000},
   {customerName : "Omer", isCreditSale : true, amount :20_000},
   {customerName : "Daniel", isCreditSale : true, amount :55_000},
   {customerName : "Abraham", isCreditSale : true, amount :60_000},
]

let filteredSales = sales.filter((sale)=> sale.amount > 15000 && sale.isCreditSale===true)

console.log(filteredSales)

//Reduce methods

let sum = ages.reduce((sum,age)=> {
   return sum+age
} , 0) //sum initialised to zero (0)

console.log(sum)

let donations = [
   {donor: "Paul", amount:500},
   {donor: "Kitsa", amount:500},
   {donor: "Ondongo", amount:300},
   {donor: "Uwase", amount:1500},
   {donor: "Zahra", amount:700},
   
]

donations.reduce((tottalDonations,donor)=>{
   return tottalDonations + donor.amount}, 5000

)
//Working with indices

let users = [
    "Yahaya",
    "Daniel",
    "Hana",
    "Ibra"

]

let otherUsers =["Ismail", "Uwase", "Simba"]
//1. Using indices
// console.log(otherUsers[1]);


//2. Using .length to know the number/length of the array.
//console.log(users.length);
//console.log(otherUsers.length);

//How to correct user spelling

//console.log(users[1]);
users[1]="Daniel"
// users[1]=${users=[1]}Akim;


console.log(users[1])

//using pusing method to add array at the end of the array
users.push("Patient")
//using unshift to add at the beginning of the array
users.unshift("Olivier")
console.log(users)

//using pop to remove the last array
users.pop()
console.log(users)

//using shift to remove the first array
users.shift()
console.log(users)

//remove or add elements at any position
//let deleteUsers=users.splice(2, 1)
//or
users.splice(2,1)
console.log(users)
console.log(deleteUsers)


let newuserDatabase =users + deleteUsers
console.log(newuserDatabase)


//finding data in array
let indexOfHana= users.indexOf("Hana")
console.log(indexOfHana)

let indexOfJohn= users.indexOf("John")
if(indexOfHana==-1){
    console.log("Hana doesn't exist")
}
else{("Hana exists")}


// let doesJohnExist = users.includes("John")
// users.push("John")

let ages =[13,23,45,56,67]

// let indexOf13YrOlds = ages.indexOf(13)
console.log(`${indexOf13YrOlds} is the index of the 13 yr old`)

let do45YrOldsExist=ages.includes(45)
console.log(do45YrOldsExist)

//reverse - flips the data
let ages1 =[30, 40, 50, 60, 70]
ages.reverse(ages1)
console.log(ages1)

//How to sort your elements in descending or ascending order
let ages2 =[30, 40, 50, 60, 70]
let sortedAges2 = ages2.toSorted(ages2)
console.log(ages2)
console.log(sortedAges)

//js doc types for arrays
//helps in restricking you same data types
/** @type {number[]} */

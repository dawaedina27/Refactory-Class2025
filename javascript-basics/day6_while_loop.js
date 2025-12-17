//While Loop: Used when you do not know the number of repetitions, but the loop continues as long as the condition is true.

//while(logical expression)

let isLoggedIn = false


while(isLoggedIn==false){
    console.log("please provide your credentials")

    isLoggedIn = true
}

// Infinity loop continue running. may hang the computer
while(true){
    console.log("This is an infinity loop")
}




let sum = 0
let step = 1

while(step<=10){
    sum += step// sum = sum + step
    step++ //update the counter
}
console.log(sum)
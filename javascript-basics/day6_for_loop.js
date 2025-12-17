//Day 6: LOOPS & ITERACTION
//Module: JavaScript Fundamentals (Week 2)
//Session 6/20 | KGL System Context


//loops
//for loops
//for (initialization; condition; update){print}

// for(let step=1; step<=10;step++){
//     //run our loop and carry out any execution
//     console.log("Step:", step)
//     }

    //bad style for loop example
    // let sum = 0
    // sum = 1+2+3+4+5+6+7+8+9+10
    // console.log(sum)
    // let sum = 0
    // for (let num = 1; num <= 10; num++){
    //     sum = sum + num
    // }
    // console.log(sum)

    let firstName = "Victor"

    // console.log(firstName(0))
    // console.log(firstName(1))
    // console.log(firstName(2))
    // console.log(firstName(3))
    // console.log(firstName(4))
    // console.log(firstName(5))
    // console.log(`Length of ${firstName} `)

    for (let index = 0; index<firstName.length; index++){
        console.log(firstName(index))
    }

    //scope
    //global scope and local scope

    let age = 25
    function showAge(){
        let age = 30
        console.log(age)
    }
console.log(showAge())


//while loop



//for



let people = [
    "doctor",
    "lawyer",
    "general",
    "teacher",
    "engineer",
    "general",
    "programmer"
]

for (const person of people){
    if(person==="general"){
        continue
    }
    console.log(person)
}

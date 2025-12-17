if (userRole==`Sales Agent`){
    console.log("Error: No sales agent is allowed to record produce.");

}

let availableStock = 500;
let requestedTonnage = 600;

if(availableStock >= requestedTonnage){
    //condition True: process sale
    console.log("Sale recorded");
}
else{
    //Condition FALSE: Deny Sale
    console.log("Out of stock");
}
// Maps

let priceList = [
    //First item key, second is the value
    ["Beans", 4500],
    ["Peas", 5000],
    ["Matoke", 10000],
    [23, "Abdalla"]
]
const prices = new Map(priceList)

prices.set("Rice", 5000)

prices.delete(23)

console.log(prices)

console.log(prices.get("Beans"))
console.log(prices.get(23))
console.log(priceList.has("Posho"))
// prices.forEach((value,key)=>{
//     if(value===5000){
//         console.log(`${value} =>5000`)
//     }
// })

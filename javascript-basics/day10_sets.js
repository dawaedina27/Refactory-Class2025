let users = [
    "Zahra",
    "Florence",
    "Uwase",
    "Daniel",
    "Zahra"
]


const uniqueUsers = new Set(users);
console.log(uniqueUsers)

//add another user
uniqueUsers.add("Mark")

//remove a user
uniqueUsers.delete("Uwase")
console.log(uniqueUsers)


let sales = [
    {customer: "Patrick", amountPaid: 5_000, branch: "Kampala"},
    {customer: "Patrick", amountPaid: 15_000, branch: "Masaka"},
        {customer: "Patrick", amountPaid: 45_000, branch: "Gulu"},
            {customer: "Patrick", amountPaid: 55_000, branch: "Kampala"},
                {customer: "Patrick", amountPaid: 73_000, branch: "Kampala"},
]

let branches = sales.map((sale)=> sale.branch);

let uniqueBranches = new Set(branches)

console.log(un)

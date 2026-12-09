const revenue = 0.005
let monthly_deposit = Number(prompt("How much do you deposit monthly?"))
let months = Math.round(Number(prompt("For how many months?")))

let balance = 0

for (let i = 0; i < months; i++) {

    balance += monthly_deposit
    balance += balance * revenue

    console.log(`${i + 1}° month: R$ ${balance.toFixed(2)}`)

}

let total_deposited = monthly_deposit * months
let total_revenue = balance - total_deposited

console.log(`Total deposited: R$ ${total_deposited.toFixed(2)}`)
console.log(`Total revenue: R$ ${total_revenue.toFixed(2)}`)
console.log(`Final balance: R$ ${balance.toFixed(2)}`)

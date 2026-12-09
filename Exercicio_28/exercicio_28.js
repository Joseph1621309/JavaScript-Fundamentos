let investment = Number(prompt("How much do you want to invest?"))
let revenue = Number(prompt("What is the monthly revenue rate (%)?"))

let months = 0
let initial_value = investment

while (investment < initial_value * 2){

    investment += investment * (revenue / 100)

    months++

}

console.log(`Initial investment: R$ ${initial_value.toFixed(2)}`)
console.log(`Final value: R$ ${investment.toFixed(2)}`)
console.log(`The investment doubled in ${months} months.`)

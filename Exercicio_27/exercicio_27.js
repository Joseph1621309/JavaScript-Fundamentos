
let phone_percent = 100
let half_consume_hour = 0
let hours = 0
let spent = 0
let economy_mode = false

while (true){

    spent = Number(prompt("How much in percent your cell phone spends each hour?"))

    if (!isNaN(spent) && spent > 0){
        break
    }else{
        alert("Digit a valid number.")
    }
}

while (phone_percent > 0){

    hours++

    if (phone_percent <= 15 && economy_mode === false){

        economy_mode = true
        half_consume_hour = hours

        alert("Low battery! Economy mode activated.")

    }

    if (economy_mode === true){
        phone_percent -= spent / 2
    }else{
        phone_percent -= spent
    }

}

console.log(`Economy mode activated at hour: ${half_consume_hour}`)
console.log(`The cell phone discharged in ${hours} hours.`)


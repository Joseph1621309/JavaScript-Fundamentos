let money = Number(prompt("How much money you have?: ")).toFixed(2)
let converted_value = 0

function tax (value, currency){

    let final_tax = value * 0.98
    let final_value = value - final_tax
    console.log(`Well, with this amount of money in Brazilian reais you'll have in total:\n ${final_value} ${currency}. `)
    console.log(`This value has alredy discount of 2%, that is equivalent to ${final_tax}.`)
    
}

let coin = prompt("In which currency do you intend to purchase funds?: (USD, EUR, ARS, JPY)").toUpperCase()

switch (coin){

    case 'USD':
        converted_value = money * 5.59
        tax(converted_value, coin)
        break

    case 'EUR':
        converted_value = money * 6.07
        tax(converted_value, coin)
        break
    
    case 'ARS':
        converted_value = money * 289.08
        tax(converted_value, coin)
        break
    
    case 'JPY':
        converted_value = money * 28.74
        tax(converted_value, coin)
        break

    default:
        console.log("invalid currency")
}


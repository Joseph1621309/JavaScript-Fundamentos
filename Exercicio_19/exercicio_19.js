
let consumption = Number(prompt("Enter your energy consumption (kWh): "))
let flag = prompt("Enter the tariff flag (green, yellow, red1, red2): ").toLowerCase()

let base_rate = 0.80
let additional = 0

switch (flag) {
    case 'green':
        additional = 0
        break

    case 'yellow':
        additional = 0.02
        break

    case 'red1':
        additional = 0.04
        break

    case 'red2':
        additional = 0.08
        break

    default:
        console.log("Invalid tariff flag.")
        break
}

if (consumption >= 0 && ['green', 'yellow', 'red1', 'red2'].includes(flag)) {
    let total = consumption * (base_rate + additional)

    console.log(`Total energy bill: R$${(total).toFixed(2)}`)
} else if (consumption < 0) {
    console.log("Invalid energy consumption.")
}

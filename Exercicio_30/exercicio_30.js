
const money = [100, 50, 20, 10, 5, 2, 1, 0.5]

let revenue = 0
let sales = 0

let snack_machine = [
    {ID: "A1", PRODUCT: "Water", PRICE: 3.50, STOCK: 3},
    {ID: "A2", PRODUCT: "Soda", PRICE: 6.00, STOCK: 2},
    {ID: "B1", PRODUCT: "Chips", PRICE: 7.50, STOCK: 2},
    {ID: "B2", PRODUCT: "Chocolate", PRICE: 5.00, STOCK: 1}
]

function buy(){

    while (true){

        let buy_option = prompt(`
            What product do you want to buy?
            Water (A1)
            Soda (A2)
            Chips (B1)
            Chocolate (B2)
            Cancel (0)
            Exit (sair)
        `)

        if (buy_option === null || buy_option.trim().toLowerCase() === "sair"){
            return -1
        }

        buy_option = buy_option.trim().toUpperCase()

        switch (buy_option){

            case "A1": 
                return 0
            case "A2":
                 return 1
            case "B1": 
                return 2
            case "B2": 
                return 3
            case "0": 
                return null
            default:
                alert("Digit a valid option.")
        }
    }
}

function pay(price){

    let amount_paid = 0

    while (amount_paid < price){

        let input = prompt(
            `Price: R$ ${price.toFixed(2)}
            Remaining: R$ ${(price - amount_paid).toFixed(2)}
            Accepted: ${money}
            Cancel (0)`
        )

        if (input === null || input.trim() === "0"){
            console.log(`Refund: R$ ${amount_paid.toFixed(2)}`)
            return null
        }

        let pay_value = Number(input)

        if (money.includes(pay_value)){

            amount_paid = Number((amount_paid + pay_value).toFixed(2))

        }else{

            alert("Insert a valid coin/bill!")
        }
    }

    return amount_paid
}

while (true){

    let product_index = buy()

    if (product_index === -1){
        break
    }

    if (product_index === null){
        continue
    }

    let product = snack_machine[product_index]

    if (product.STOCK <= 0){

        alert("Product out of stock!")
        continue
    }

    let amount_paid = pay(product.PRICE)

    if (amount_paid === null){

        alert("Purchase canceled!")
        continue
    }

    let change = Number((amount_paid - product.PRICE).toFixed(2))

    product.STOCK--

    revenue = Number((revenue + product.PRICE).toFixed(2))
    sales++

    console.log(`Product: ${product.PRODUCT}`)
    console.log(`Change: R$ ${change.toFixed(2)}`)
    console.log("Purchase completed!")
}

console.log("===== MACHINE REPORT =====")
console.log(`Total revenue: R$ ${revenue.toFixed(2)}`)
console.log(`Total sales: ${sales}`)

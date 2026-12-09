
let total_value = 0
let expensive = 0
let quantity = 0

while (true){

    let option = Number(prompt("What option you want acess?: \n (1)new product \n (0)finish"))

    switch (option){

        case 1:

            let new_product_value = Number(prompt("Digit a new product's value:"))

            total_value += new_product_value
            quantity++

            if (expensive < new_product_value){
                expensive = new_product_value
            }

            break

        case 0:
            break

        default:
            alert("Digit a valid option.")
            continue
    }

    if (option === 0){
        break
    }
}

if (total_value > 300){
    total_value = total_value * 0.9
}

console.log(`Quantity of products: ${quantity}`)
console.log(`Most expensive product: R$ ${expensive.toFixed(2)}`)
console.log(`Total spent: R$ ${total_value.toFixed(2)}`)

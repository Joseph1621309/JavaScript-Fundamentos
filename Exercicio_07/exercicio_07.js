let purchase = Number(prompt("How much my purchases came to?: "))
let weight = Number(prompt("And how much it weighed heavily?(on kilograms): "))

const SHIPPING = 0

if (purchase > 250){

    console.log("Ok, you have free shipping!")

}else if (weight <= 1){

    SHIPPING = 15.00
    console.log(`Ok. the shipping will cost R$ ${SHIPPING}.`)

}else if (weight <=5){

    SHIPPING = 25.00
    console.log(`Ok. the shipping will cost R$ ${SHIPPING}.`)

}else {

    SHIPPING = 25 + ((weight - 5).toFixed(0) * 4)
    console.log(`Ok. the shipping will cost R$ ${SHIPPING}.`)
}


console.log("Thank to buy with us!")
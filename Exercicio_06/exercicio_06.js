let fuel_1 = Number(prompt("How much gasoline cost?: "))
let fuel_2 = Number(prompt("And Etanol?: "))
const diference = ((fuel_1 - fuel_2) / ((fuel_1 + fuel_b) / 2) * 100)


if (fuel_2 <= (fuel_1 * 0.7)){

    console.log("Ok, i'll take 10 liters of Etanol.")

}else{

    console.log("Ok, i'll take 10 liters of gasoline.")
}


console.log(`The diference between gasoline and etanol on percent is ${diference}%.`)
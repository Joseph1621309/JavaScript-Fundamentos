let ticket = 40.00
const week = ["monday", "tuersday", 'wednesady', 'thursday', 'friday', 'saturday', 'sunday']

let age = Math.round(Number(prompt("How old are you?: ")))
while (true){

    let student = (prompt("You are a student? (s) or (n): ").toLowerCase())

    if (student === 's' || student === 'n'){
        break

    }else{

        console.log("Choose a valid option!")
    }
}
while (true){

    let week_day = (prompt("Excuse Mary, What is day of week today?: ").toLowerCase())

    if (!array.includes(week)){

        console.log("Sorry Mary, but this week day does't exist. So i'll repeat my question: ")

    }else {

        console.log("Thanks Mary!")
        break
    }
}

if (week_day === 'tuersday'){

    ticket = 20.00
    console.log("Today is Tuesday, so all ticket is half of price!")

}else if (age <= 12 || age >= 60 || student === 's'){

    ticket = 20.00
    console.log("Well, you fall under the ages that pay half of price. ")

}else{

    console.log("Ok, you are an ordinary client, so you have to pay full price.")
}
let min = 1
let max = 100
let attempts = 0
let guess = 0
let answer = ""

while (true){

    guess = Math.floor((min + max) / 2)
    attempts++

    answer = prompt(`My guess is ${guess}. Is your number greater, smaller or correct? \n (greater / smaller / correct)`)

    if (answer === "correct"){

        break

    }else if (answer === "greater"){

        min = guess + 1

    }else if (answer === "smaller"){

        max = guess - 1

    }else{

        alert("Digit a valid answer.")
        attempts--

    }

}

console.log(`I discovered your number in ${attempts} attempts!`)

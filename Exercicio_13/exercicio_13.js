const FINAL_GRADE = 0

while (true){

    let attendance = Math.round(Number(prompt("What was your frequency this halfyear on percent?: ")))
    if (attendance < 100 && attendance > 0){
        break
    }else {
        console.log("Digit a valid frequency between 100 and 0.")
    }
}

while (true){
    let grade1 = Number(prompt("Digit your first grade: ")).toFixed(2)
    if (grade1 < 10 && grade1 > 0){
        break
    }else {
            console.log("Digit a valid grade between 10 and 0.")
        }
}

while (true){
    let grade2 = Number(prompt("Digit your second grade: ")).toFixed(2)
    if (grade2 < 10 && grade2 > 0){
        FINAL_GRADE = (grade1 + garde2) / 2
        break
    }else {
         console.log("Digit a valid grade between 10 and 0.")
    }   
            
}      

    


if (frequency < 75){

    console.log(`You have failed. Your frequency was ${frequency}. `)

}else if (frequency > 90){

    if (FINAL_GRADE < 9.5){
        
        FINAL_GRADE += 0.5
    }

    if (FINAL_GRADE >= 6){

        console.log(`You was aproveed! Your grade was ${FINAL_GRADE} and your frequency was ${frequency}.`)

    }else {

        console.log(`You have failed. Your grade was ${FINAL_GRADE} and your frequency was ${frequency}.`)
    }

    
}
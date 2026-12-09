while (true){

    let hour = Math.round(Number(prompt("What time is it now?: ")))
    if (hour >= 0 && hour <= 23){
        break
    }else {
         console.log("Choose a valid hour.")
    }
}

while (true){
    let minutes = Math.round(Number(prompt("And minutes?: ")))
    if (minutes >= 0 && minutes <=59){
        console.log(`The time ${hour}:${minutes} is valid.`)
        break
    }else {
        console.log("Choose a valid minutes.")
    }   
}


if (hour >= 0 && hour <6){

    console.log("Good early morning!")

}else if (hour >=6 && hour <12){

    console.log("Good morning!")

}else if (hour >=12 && hour <18){

    console.log("Good afternoon!")

}else{

    console.log("Good Night!")
}
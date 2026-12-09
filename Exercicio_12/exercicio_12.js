const sum = 0

while (true){

    let priority = Math.round(Number(prompt("What it is priority leval? The value must be between 1 and 3: ")))
    if (priority >0 && priority <3){
        break
    }else{
        console.log("Choose a valid value.")
    }
}

while (true){
    let urgency = Math.round(Number(prompt("And urgency level? The value must be between 1 and 3: ")))
    if(urgency >0 && urgency <3){
        sum = urgency + priority
        break

        }else{
            console.log("Choose a valid value.")
        }
}


if (sum === 6){

    alert("This case has a Critical level!")

}else if (sum === 5){

    alert("This case has a High level!")

}else if (sum === 4 || sum === 3){

    alert("This case has a middle level!")

}else{

    alert("This case has a Low level!")
}
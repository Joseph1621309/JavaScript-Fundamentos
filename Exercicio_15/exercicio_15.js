const week = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

let plate = Math.round(Number(prompt("What's last number of your car's plate?: ")))
while (true){

    let hour = Math.round(Number(prompt("At what time you intended come here?: ")))
    if (hour >= 0 && hour <=23){
        break
    }else{
        console.log("Digit a valid time hour.")
    }    
}

while (true){

    let week_day = prompt("Digit a valid day of the week?: ")
    if (!week.includes(week_day)){
        console.log("Digit a valid day of week.")
    }else{
        break
    }
}

let restricted = false

switch (week_day) {
    case 'monday':
        restricted = plate == 1 || plate == 2
        break

    case 'tuesday':
        restricted = plate == 3 || plate == 4
        break

    case 'wednesday':
        restricted = plate == 5 || plate == 6
        break

    case 'thursday':
        restricted = plate == 7 || plate == 8
        break

    case 'friday':
        restricted = plate == 9 || plate == 0
        break

    default:
        restricted = false
}

if (restricted && (hour >= 7 && hour < 10 || hour >= 17 && hour < 20)) {
    console.log("Your car cannot circulate at this time!")
} else {
    console.log("Your car can circulate!")
}
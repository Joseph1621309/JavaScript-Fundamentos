
for (let hour = 8; hour <= 12; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {

        if (hour == 12 && minute > 0) {
            break
        }

        let formatted_hour = String(hour).padStart(2, '0')
        let formatted_minute = String(minute).padStart(2, '0')

        console.log(formatted_hour + ":" + formatted_minute)
    }
}


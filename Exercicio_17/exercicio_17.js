
let delivery_status = prompt("Enter the order status (P, A, S, E, C): ").toUpperCase()

let description = ""
let can_cancel = false

switch (delivery_status) {
    case 'P':
        description = "Pending"
        can_cancel = true
        break

    case 'A':
        description = "Accepted"
        can_cancel = true
        break

    case 'S':
        description = "Out for delivery"
        break

    case 'E':
        description = "Delivered"
        break

    case 'C':
        description = "Canceled"
        break

    default:
        description = "Invalid status"
}

console.log("Order status: " + description)

if (description != "Invalid status") {
    if (can_cancel) {
        console.log("This order can still be canceled.")
    } else {
        console.log("This order can no longer be canceled.")
    }
}

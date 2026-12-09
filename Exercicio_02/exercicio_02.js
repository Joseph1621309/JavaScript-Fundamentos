const tax = 5.00

let balance = Number(prompt("How many you have on your ticket?: "))

alert(`You can make ${((balance / tax).toFixed(0))} trips until you need recharge your ticket again.`)
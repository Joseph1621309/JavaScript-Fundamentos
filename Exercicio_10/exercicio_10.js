let salary = Number(prompt("How much is your salary?: ")).toFixed(2)
let invoice_installment = Number(prompt("How much you need to pay this mouth?: ")).toFixed(2)

if (invoice_installment > (salary * 0.3)){

    console.log("denied")

}else{

    console.log("aproveed")
}
let internet_consume = Number(prompt("How much Gb you consume in one mouth?: ")).toFixed(2)

const plan_A = 55.00
const plan_B = (30.00 + ((internet_consume - 5) * 3.00)).toFixed(2)

if (internet_consume > 20){

    console.log(`So, you'll need subscribe plan B, and you'll pay on average R$ ${plan_B}.`)

}else if (internet_consume > 13){

    console.log(`In this case, the best plan to you subscribe is plan A, and you'll pay R$ ${plan_A}.`)

}else {

    console.log(`In this case, the best plan to you subscribe is plan A, and you'll pay R$ ${plan_B}.`)
}
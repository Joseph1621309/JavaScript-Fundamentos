const candidates = {1:{Yelena: 0}, 2:{Mark:0}, 3:{Ellie:0}, 0:{null:0} }
let votes = Math.round(Number(prompt("How many votes we had?")))

const options = Object.keys(candidates)

console.log(`In total we had:`)

for (let i = 0; i < votes; i++) {

    let random = Math.floor(Math.random() * options.length)

    let candidate = options[random]

    let name = Object.keys(candidates[candidate])[0]

    candidates[candidate][name]++
    
}
for (let j = 0; j < 4; j++){

    let candidate = options[j]
    let name = Object.keys(candidates[candidate])[0]

    console.log(`${name}: ${candidates[candidate][name]} votes`)

}

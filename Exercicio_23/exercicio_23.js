const a_consonant = ['b','c','d','f','g','h','j','k','l','m','n','p','q','r','s','t','v','w','x','y','z','ç']
const a_vowel = ['a','e','i','o','u','á','à','â','ã','é','ê','í','ó','ô','õ','ú']

let vowel = 0
let consonant = 0
let number = 0
let empty_space = 0


let sentence = prompt("write just some text: ")

for (let i of sentence){

    switch (true){

        case a_consonant.includes(i):
            consonant ++
            break
        case a_vowel.includes(i):
            vowel ++
            break
        case i === " ":
            empty_space ++
            break
        case !isNaN(i):
            number ++
            break
        default:
            continue
    }
}

console.log(`This sentence has ${consonant} consonats, ${vowel} vowels, ${number} numbers and ${empty_space} empty spaces.`)
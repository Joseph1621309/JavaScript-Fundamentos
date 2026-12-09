let palin = []
let word = prompt("Digit a word: ").trim()

for (let i = word.length; i >= 0; i-- ){
    palin.push(word[i])
}

if (palin.join("") === word){
    console.log("It word is a palindrome!")
}else{
    console.log("It word is't a palindrome.");
}
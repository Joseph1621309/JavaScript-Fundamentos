let num = Math.round(Number(prompt("Choose a number: ")))
let hash_ray = new Array(num).fill(" ")

for (let hash = 1; hash <= num; hash++){

    hash_ray[num - hash] = "#"
    console.log(hash_ray.join(""))
}
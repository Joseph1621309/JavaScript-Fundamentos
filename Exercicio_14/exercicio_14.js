const num = Number(prompt("Digit a number:"))

if (entrada === null) {

  console.log("Operation cancelled")

}else if (entrada.trim() === "") {

  console.log("Nothing was digited")

}else if (isNaN(num)) {

  console.log("invalid value")
  
}else {
  console.log(`the doble of number ${num} is ${num * 2}`)
}


/*
  Diferença entre == e === com null:
  - entrada === null (igualdade estrita): verifica valor e tipo. Só é verdadeira se o usuário clicar em "Cancelar" (que retorna null).
  - entrada == null (igualdade solta): faz coerção de tipos e retorna true tanto para null quanto para undefined. 
    Neste caso específico com prompt(), o comportamento prático acaba sendo o mesmo porque o prompt() só retorna string ou null (nunca undefined). Porém, usar === é uma boa prática para evitar conversões implícitas indesejadas.
*/
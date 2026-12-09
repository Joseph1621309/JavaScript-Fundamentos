let liters = Number(prompt("How much is the price of gas?:")?.replace(",", "."));
let km = Number(prompt("How many kilometers to our destination?:")?.replace(",", "."));
let consume = Number(prompt("How many km per liter does your car do?:")?.replace(",", "."));

let costPerKm = (liters / consume).toFixed(2);
let totalCost = ((km * 2 / consume) * liters).toFixed(2);

alert(`We'll pay R$ ${costPerKm} for each km, and we'll pay in total R$ ${totalCost} to make this trip.`);



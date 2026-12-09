const avaiable_bills = [100, 50, 20, 10, 5, 2, 1]
let change = [];

let total_due = Number(prompt("How many is my change?: ").replace(",", "."));

for (const i of avaiable_bills) {
  if (total_due < 1) {
    break;
  }

  while (total_due >= i) {
    change.push(`R$ ${i}`);
    total_due -= i;
  }
}

let remaining_cents = Math.round(total_due * 100);

if (remaining_cents > 0) {
  change.push(`${remaining_cents} cents`);
}

alert(`Here is your change:\n${change.join("\n")}`);


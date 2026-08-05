//TIP CALCULATOR
const billAmount = 600;
const tipPercent = 33;
const tipAmount = (billAmount * (tipPercent/100));
const totalBill = (tipAmount + billAmount);
console.log(`Your tipAmount is $${tipAmount} and your totalBill is $${totalBill}`)
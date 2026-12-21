let amount = Number(prompt("Enter shopping amount:"));

alert("Press f12 or crtl + shift + I and go to console section for output");

if (isNaN(amount) || amount < 0) {
    console.log("Invalid Input");
} else {
    let discount = 0;

    if (amount >= 5000) {
        discount = amount * 0.20;
        console.log("Discount Applied: 20%");
    } else if (amount >= 3000 && amount < 5000) {
        discount = amount * 0.10;
        console.log("Discount Applied: 10%");
    } else {
        console.log("No Discount");
    }

    let finalAmount = amount - discount;
    console.log("Original Amount: " + amount);
    console.log("Discount Amount: " + discount.toFixed(2));
    console.log("Final Payable Amount: " + finalAmount.toFixed(2));
}
let units = Number(prompt("Enter electricity units:"));
let bill = 0;

alert("Press f12 or crtl + shift + I and go to console section for output");

if (units <= 100) {
    bill = units * 10;
} else if (units > 100 && units <= 200) {
    bill = (100 * 10) + ((units - 100) * 15);
} else {
    bill = (100 * 10) + (100 * 15) + ((units - 200) * 20);
}

console.log("Total Bill: Rs. " + bill);
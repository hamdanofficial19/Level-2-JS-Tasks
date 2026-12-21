let temp = Number(prompt("Enter temperature in °C:"));

alert("Press f12 or crtl + shift + I and go to console section for output");

if (isNaN(temp)) {
    console.log("Invalid Input");
} else if (temp > 40) {
    console.log("Very Hot");
} else if (temp >= 30 && temp <= 40) {
    console.log("Hot");
} else if (temp >= 20 && temp <= 29) {
    console.log("Normal");
} else if (temp < 20 && temp >= 0) {
    console.log("Cold");
} else if (temp < 0) {
    console.log("Extreme Cold");
}
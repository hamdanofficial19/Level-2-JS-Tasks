let secretNumber = 7;

let guess = Number(prompt("Guess a number between 1 and 10:"));
alert("Press f12 or crtl + shift + I and go to console section for output");
if (guess === secretNumber) {
    console.log("Congratulations");
} else if (guess < secretNumber) {
    console.log("Too Low");
} else {
    console.log("Too High");
}
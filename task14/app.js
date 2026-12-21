let percent = +prompt("Enter your percentage:");

alert("Press f12 or crtl + shift + I and go to console section for output");

if (percent > 100 || percent < 0) {
    alert("Invalid Input")
} else if (percent >= 90 && percent <= 100) {
    console.log("Grade: A+");
} else if (percent >= 80 && percent <= 89) {
    console.log("Grade: A");

} else if (percent >= 70 && percent <= 79) {
    console.log("Grade: B");

} else if (percent >= 60 && percent <= 69) {
    console.log("Grade: C");

} else if (percent >= 50 && percent <= 59) {
    console.log("Grade: D");

}else if (percent < 50 && percent >= 0) {
    console.log("Grade: Fail");
}
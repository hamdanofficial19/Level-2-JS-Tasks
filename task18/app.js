let signal = prompt("Enter traffic light color (Red, Yellow, Green):");

alert("Press f12 or crtl + shift + I and go to console section for output");

if (signal === null) {
    console.log("Invalid Signal");
} else {
    let color = signal.trim().toLowerCase();

    if (color === "red") {
        console.log("Stop");
    } else if (color === "yellow") {
        console.log("Ready");
    } else if (color === "green") {
        console.log("Go");
    } else {
        console.log("Invalid Signal");
    }
}
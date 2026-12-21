let user_name = prompt("Enter your correct username:");
let userPassword = +prompt("Enter your correct password:");

if (user_name === "admin" && userPassword === 123456) {
    alert("Login Successfully!");
} else {
    alert("Invalid Credential.");
}
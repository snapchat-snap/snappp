function showError(message){
document.getElementById("errorMsg").innerText = message;
}

function clearError(){
document.getElementById("errorMsg").innerText = "";
}

function signupUser(){

let email = document.getElementById("signupEmail").value;
let password = document.getElementById("signupPassword").value;

clearError();

if(email === "" || password === ""){
showError("Please fill all fields");
return;
}

if(password.length < 6){
showError("Password must be at least 6 characters");
return;
}

localStorage.setItem("userEmail", email);
localStorage.setItem("userPassword", password);

alert("Signup successful!");

window.location.href = "login.html";

}

function loginUser(){

let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;

let storedEmail = localStorage.getItem("userEmail");
let storedPassword = localStorage.getItem("userPassword");

clearError();

if(email === storedEmail && password === storedPassword){

alert("Login Successful");

window.location.href = "dashboard.html"; // redirect after login

}
else{
showError("Invalid Email or Password");
}

}

function togglePassword(id){

let input = document.getElementById(id);
let icon = input.nextElementSibling.querySelector("i");

if(input.type === "password"){
input.type = "text";
icon.classList.remove("fa-eye");
icon.classList.add("fa-eye-slash");
}
else{
input.type = "password";
icon.classList.remove("fa-eye-slash");
icon.classList.add("fa-eye");
}

}

function checkStrength(){

let pass = document.getElementById("signupPassword").value;
let strength = document.getElementById("strength");

if(pass.length < 6){
strength.innerHTML = "Weak Password";
strength.style.color = "red";
}

else if(pass.match(/[A-Z]/) && pass.match(/[0-9]/)){
strength.innerHTML = "Strong Password";
strength.style.color = "green";
}

else{
strength.innerHTML = "Medium Password";
strength.style.color = "orange";
}

}
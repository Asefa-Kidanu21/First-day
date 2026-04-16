
let loginBtn = document.getElementById("loginBtn");
let signupBtn = document.getElementById("signupBtn");

let loginForm = document.getElementById("loginForm");
let signupForm = document.getElementById("signupForm");

// show login
loginBtn.addEventListener("click", function() {
    loginBtn.style.display ="none";
    signupBtn.style.display ="block";
    loginForm.style.display = "block";
    signupForm.style.display = "none";
});

// show signup
  signupBtn.addEventListener("click", function() {
  signupBtn.style.display ="none";
  loginBtn.style.display ="block";
  loginForm.style.display = "none";
  signupForm.style.display = "block";
});


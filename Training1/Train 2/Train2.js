
// forms
let loginForm = document.getElementById("loginForm");
let signupForm = document.getElementById("signupForm");

let gologin = document.getElementById("goLogin");
let gosignup = document.getElementById("goSignup");


// output
let output = document.getElementById("output");


gologin.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.style.display = "block";
  signupForm.style.display = "none";
  output.textContent = "";
});

gosignup.addEventListener("click", (e) => {
  e.preventDefault();
  signupForm.style.display = "block";
  loginForm.style.display = "none";
  output.textContent = "";
});




signupForm.addEventListener("submit", function(e) {
  e.preventDefault();

  let user = document.getElementById("signupUser").value;
  let email = document.getElementById("signupEmail").value;
  let pass = document.getElementById("signupPass").value;

  // store in browser
  localStorage.setItem("user", user);
  localStorage.setItem("pass", pass);

  output.textContent = "Signup successful! User: " + user;
  output.style.color = "green";
  signupForm.reset();
   
});



loginForm.addEventListener("submit", function(e) {
  e.preventDefault();

  let user = document.getElementById("loginUser").value;
  let pass = document.getElementById("loginPass").value;

  let savedUser = localStorage.getItem("user");
  let savedPass = localStorage.getItem("pass");


  if (user === savedUser && pass === savedPass) {
    output.textContent = "Welcome back, " + user;
    output.style.color = "green";
  } 

  else if (user !== savedUser) {
    output.textContent = "Incorrect username!";
    output.style.color = "2px solid red";
    loginUser.style.border = "2px solid red";
    
  }
  else if (pass !== savedPass) {
    output.textContent = "Incorrect password!";
    output.style.color = "red";
    loginPass.style.border = "2px solid red";
    
    
  
  }
  else {
    output.textContent = "Invalid credentials!";
    output.style.color = "red";
    
  }
  loginForm.reset();
  
  
});

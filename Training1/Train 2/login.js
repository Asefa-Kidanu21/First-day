
let users=[
    {username:"Asefa",password:"1234"},
    {username:"Zewotr",password:"1234"},
    {username:"Henok",password:"1234"}
];

let form=document.getElementById("loginForm");
let output=document.getElementById("output");

form.addEventListener("submit", function(e) {
  e.preventDefault();

let user=document.getElementById("username").value;
let password=document.getElementById("password").value;

let inputs=document.querySelectorAll(".in");

inputs.forEach(input=>{
    input.style.border="";
});

    let foundUser=users.find(u=>u.username===user && u.password===password);
    if(foundUser) {
        output.textContent="Login successful! Welcome, " + foundUser.username;
        output.style.color="blue";
        loginForm.reset();
    }
    
        else {
        output.textContent="Invalid username or password.";
        output.style.color="red";
        inputs.forEach(input=>{
            input.style.border="2px solid red";
            loginForm.reset();
        });
        loginForm.reset();
    }
});
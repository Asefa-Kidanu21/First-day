



// let button=document.getElementById("button1");
// button.addEventListener("click", function(e) {
//     let name=document.getElementById("text1").value;

//    let display=document.querySelector(".display");
//     display.textContent="Hello, " + name + "!";
//     console.log(e);
    
// });


// let arr=[1,2,3,4,5];
// arr.forEach((num)=>{
//     console.log(num);
// });

// let squaredArr=arr.map((num)=>{
//     return num*num;
// });
// console.log(squaredArr);

// let evenArr=arr.filter((num)=>{
//     return num%2===0;
// });
// console.log(evenArr);

// let sum=arr.reduce((acc,num)=>{
//     return acc+num;
// },0);
// console.log(sum);


// let showpassword=document.getElementById("show");
// showpassword.addEventListener("click", ()=> {
//     let passwordInput=document.getElementById("password");
//     if(passwordInput.type==="password"){
//         passwordInput.type="text";
    
//     } else {
//         passwordInput.type="password";
      
//     }

// } );

let menubtn=document.getElementById("menu-btn");

menubtn.addEventListener("click", function() {
    let menu=document.getElementById("nav");
    menu.classList.toggle("active");

});

let toggle=document.getElementById("toggle");

toggle.addEventListener("click", ()=>{
 document.body.classList.toggle("dark");


});












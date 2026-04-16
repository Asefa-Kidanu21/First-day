



let display=document.querySelector("#display");
let buttons=document.querySelectorAll(".btn");
let delet=document.querySelector("#delete");
let clear=document.querySelector("#clear");
let equal=document.querySelector("#equal");

buttons.forEach(button=>{
    button.addEventListener("click",()=>{
        display.value += button.innerText;
    });
});
delet.addEventListener("click",()=>{
    display.value="";
});
equal.addEventListener("click",()=>{
    display.value=eval(display.value);
});
clear.addEventListener("click",()=>{
    display.value=display.value.slice(0,-1);

});


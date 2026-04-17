let amount=document.getElementById("amount");
let from=document.getElementById("from");
let fromflag=document.getElementById("fromflag");
let toflag=document.getElementById("toflag");
let to=document.getElementById("to");
let convert=document.getElementById("convert");
let result=document.getElementById("result");

const countrylist={
    USD:"US",
    ETB:"ET",
    INR:"IN",
    EUR:"EU",
    GBP:"GB"

};


function updateFlag(select,img){
    let currncy=select.value;
    let countrycode=countrylist[currncy];

     img.src = "https://flagcdn.com/64x48/" + countrycode.toLowerCase() + ".png";

}
from.addEventListener("change",()=>
    updateFlag(from,fromflag));
to.addEventListener("change",()=>
    updateFlag(to,toflag));
window.addEventListener("load",()=>{
    updateFlag(from,fromflag);
    updateFlag(to,toflag);
});
    convert.addEventListener("click",()=>{
        let amountValue=amount.value;
        if(amountValue==""){
            alert("Please enter an amount");
            return;
        }
          
        let fromValue=from.value;
        let toValue=to.value;
        let url=`https://api.exchangerate-api.com/v4/latest/${fromValue}`;
        fetch(url)
        .then((response)=>{
            return response.json();
        })
        .then((data)=>{
            let rate=data.rates[toValue];
            let convertedAmount=amountValue*rate;
            result.textContent=`${amountValue} ${fromValue} = ${convertedAmount} ${toValue}`;
        });
    })

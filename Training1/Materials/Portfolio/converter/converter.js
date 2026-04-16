let amount=document.getElementById("amount");
let from=document.getElementById("from");
let to=document.getElementById("to");
let convert=document.getElementById("convert");
let result=document.getElementById("result");

 convert.addEventListener("click",()=>{
    let amountValue=amount.value;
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
});
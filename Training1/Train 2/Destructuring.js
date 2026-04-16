//array iteration methods example


let [a,b,c] = [1,2,3];
[a,b,c]=[3,2,1];
console.log(a,b,c);

let num=[1,2,3,4,5];
num.forEach((n)=>{   
     console.log(n**2);
});
let arr=[1,2,3,4,5];
let newArr=arr.map((n)=>{
    return n**2;
});
console.log(newArr);
let [x,y,...z]=[1,2,3,4,5];
console.log(x,y,z);

let numbers=[1,2,3,4,5];
let newnumbers=numbers.filter((n)=>{
    return n%2===0;
});
console.log(newnumbers);

let cart=[
    {name:'apple',price:1},
    {name:'banana',price:2},
    {name:'orange',price:3}
];

let totalPrice=cart.reduce((total,item)=>{
    return total+item.price;
},0);
console.log(totalPrice);

let fruits=cart.filter((item)=>{
    return item.price>1;
}).map((item)=>{
    return item.name;
});
console.log(fruits);

let totalprice=cart.map((item)=>{
    return item.price*2;
});
console.log(totalprice);

let Firuts=["apple","banana","orange","banana","orange"];
let newFruts=Firuts.reduce((acc,fruit)=>{
    acc[fruit]=(acc[fruit]||0)+1;
    return acc;
},{});
console.log(newFruts);


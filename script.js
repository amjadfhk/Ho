
let products = JSON.parse(localStorage.getItem("products")) || [
{name:"Demo Product",price:999,img:"https://via.placeholder.com/300"}
];
const div=document.getElementById("products");
products.forEach(p=>{
div.innerHTML+=`<div class='card'><img src='${p.img}'><h3>${p.name}</h3><p>₹${p.price}</p></div>`
});

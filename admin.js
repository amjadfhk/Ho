
function addProduct(){
let p={
name:document.getElementById("name").value,
price:document.getElementById("price").value,
img:document.getElementById("img").value
};
let products=JSON.parse(localStorage.getItem("products"))||[];
products.push(p);
localStorage.setItem("products",JSON.stringify(products));
alert("Product Added");
}

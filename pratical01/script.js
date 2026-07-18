
function buy(){

alert("Product Added to Cart");

}

function searchProduct(){

let input=document.getElementById("search").value.toLowerCase();

let products=document.getElementsByClassName("product");

for(let i=0;i<products.length;i++){

let text=products[i].innerText.toLowerCase();

if(text.indexOf(input)>-1){

products[i].style.display="block";

}else{

products[i].style.display="none";

}

}

}
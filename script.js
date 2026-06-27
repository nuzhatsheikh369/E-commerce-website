const products = [
{
    id:1,
    name:"Running Shoes",
    category:"Shoes",
    price:120,
    image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
},

{
    id:2,
    name:"Smart Watch",
    category:"Watch",
    price:180,
    image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
},

{
    id:3,
    name:"Wireless Headphone",
    category:"Headphone",
    price:90,
    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},

{
    id:4,
    name:"Gaming Laptop",
    category:"Laptop",
    price:950,
    image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
},

{
    id:5,
    name:"Sports Shoes",
    category:"Shoes",
    price:150,
    image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
},

{
    id:6,
    name:"Apple Watch",
    category:"Watch",
    price:320,
    image:"https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500"
}
];

const productContainer = document.getElementById("product-container");
const search = document.getElementById("search");
const filterBtns = document.querySelectorAll(".filter-btn");

const cartBtn = document.getElementById("cart-btn");
const cart = document.getElementById("cart");

const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const cartCount = document.getElementById("cart-count");
const clearCart = document.getElementById("clear-cart");

let cartData = [];

function displayProducts(items){

productContainer.innerHTML="";

items.forEach(product=>{

productContainer.innerHTML += `

<div class="product">

<img src="${product.image}">

<div class="product-content">

<h3>${product.name}</h3>

<p>${product.category}</p>

<h2 class="price">$${product.price}</h2>

<button onclick="addToCart(${product.id})">

Add To Cart

</button>

</div>

</div>

`;

});

}

displayProducts(products);

function addToCart(id){

const product = products.find(item=>item.id===id);

cartData.push(product);

updateCart();

}

function updateCart(){

cartItems.innerHTML="";

let sum=0;

cartData.forEach((item,index)=>{

sum += item.price;

cartItems.innerHTML += `

<div class="cart-item">

<div>

<h4>${item.name}</h4>

<p>$${item.price}</p>

</div>

<button onclick="removeItem(${index})">

X

</button>

</div>

`;

});

total.innerText=sum;

cartCount.innerText=cartData.length;

}

function removeItem(index){

cartData.splice(index,1);

updateCart();

}

clearCart.onclick=function(){

cartData=[];

updateCart();

}

cartBtn.onclick=function(){

if(cart.style.display==="block"){

cart.style.display="none";

}else{

cart.style.display="block";

}

}

search.addEventListener("keyup",()=>{

const value = search.value.toLowerCase();

const result = products.filter(product=>

product.name.toLowerCase().includes(value)

);

displayProducts(result);

});

filterBtns.forEach(button=>{

button.addEventListener("click",()=>{

const category = button.dataset.category;

if(category==="all"){

displayProducts(products);

}else{

const result = products.filter(product=>

product.category===category

);

displayProducts(result);

}

});

});
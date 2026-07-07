//  PRODUCTS 

const products = [
{
id:1,
name:"Apple",
category:"Fruits & Vegetables",
weight:"1 Kg",
price:120,
image:"https://imgs.search.brave.com/ldAwxcJu9vLMLN_ONhfTaTwalufsq9VprXFC5RlrAgw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NTFVK3lrUExPdEwu/anBn",
cart:0
},

{
id:2,
name:"Banana",
category:"Fruits & Vegetables",
weight:"1 Dozen",
price:60,
image:"https://imgs.search.brave.com/k9JYFJ51DbzLawMgksyqkRS2RQ6J6zFDb3FzL1aEoJg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvNzE5/NDk2NS9wZXhlbHMt/cGhvdG8tNzE5NDk2/NS5qcGVnP2NzPXRp/bnlzcmdiJmRwcj0x/Jnc9NTAw",
cart:0
},

{
id:3,
name:"Milk",
category:"Dairy & Eggs",
weight:"1 Litre",
price:55,
image:"https://imgs.search.brave.com/MN0GFhFt7xMJ7-9GgKRPjK21CodgTZn_kt3pRDLC-ss/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly81Lmlt/aW1nLmNvbS9kYXRh/NS9BTkRST0lEL0Rl/ZmF1bHQvMjAyMy85/LzM0MjU4NDAxMi9H/Ri9ITi9LVy8xODY0/NzI0MDEvcHJvZHVj/dC1qcGVnLTUwMHg1/MDAuanBn",
cart:0
},

{
id:4,
name:"Eggs",
category:"Dairy & Eggs",
weight:"12 Pieces",
price:90,
image:"https://imgs.search.brave.com/bksTXpyp4Wk2nrT9hD9WDX7QMpMO78etXpZhkXU2RgM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9iYXNr/ZXQtZnVsbC1mcmVz/aC1mYXJtLWVnZ3Mt/YmFza2V0LWZ1bGwt/ZnJlc2gtZmFybS1l/Z2dzLWRvbi10LXB1/dC1hbGwteW91ci1l/Z2dzLW9uZS1iYXNr/ZXQtMTI2NDQzMDcy/LmpwZw",
cart:0
},

{
id:5,
name:"Potato Chips",
category:"Snacks",
weight:"100 g",
price:30,
image:"https://imgs.search.brave.com/ljCgS3kU1NlygsPnQcOubi0E6hzA5dAA0T4vlzUJbKk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTA3/ODY1NDY5Ni9waG90/by9ob21lbWFkZS1w/b3RhdG8tY2hpcHMu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PWhGMGFDTDB6bGZX/UWpIbEI2bFZKZnZK/WWNRRE9JVUUwRjNH/cnBCOEROOWs9",
cart:0
},

{
id:6,
name:"Biscuits",
category:"Snacks",
weight:"250 g",
price:40,
image:"https://imgs.search.brave.com/wpjOYajwiZFUZEFIrGMQiHhwV03RGjMIXy7ovMSfF1Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvMzY5/MDM4MTMvcGV4ZWxz/LXBob3RvLTM2OTAz/ODEzL2ZyZWUtcGhv/dG8tb2YtZnJlc2hs/eS1iYWtlZC1iaXNj/dWl0cy1vbi13b29k/ZW4tcGxhdGUuanBl/Zz9hdXRvPWNvbXBy/ZXNzJmNzPXRpbnlz/cmdiJmRwcj0xJnc9/NTAw",
cart:0
},

{
id:7,
name:"Coca Cola",
category:"Beverages",
weight:"750 ml",
price:45,
image:"https://imgs.search.brave.com/X0Z1VQWFP2WoRlPUndxJ6aATMg6w0dMHQfwTC0NoXuw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvMTEy/NTYxNjYvcGV4ZWxz/LXBob3RvLTExMjU2/MTY2LmpwZWc_YXV0/bz1jb21wcmVzcyZj/cz10aW55c3JnYiZk/cHI9MSZ3PTUwMA",
cart:0
},

{
id:8,
name:"Orange Juice",
category:"Beverages",
weight:"1 Litre",
price:95,
image:"https://imgs.search.brave.com/Me3qMoq_SeGEc6J31PBfh5ggZ3t92CTf4pQ-Wrm2dCA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/a2l0Y2hlbnRyZWF0/eS5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMjUvMDMvZnJl/c2gtc3F1ZWV6ZWQt/b3JhbmdlLWp1aWNl/LTEuanBn",
cart:0
},

{
id:9,
name:"Bread",
category:"Bakery",
weight:"400 g",
price:35,
image:"https://imgs.search.brave.com/fWnjoWuhQnhWX60Eoc6jsdlvnXPQV9_xDqW7UfbAvSE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzgv/OTg4Lzc0MS9zbWFs/bC9haS1nZW5lcmF0/ZWQtZnJlc2hseS1i/YWtlZC1icmVhZC1v/bi13b29kZW4tdGFi/bGUtaGVhbHRoeS1h/bmQtZGVsaWNpb3Vz/LWdlbmVyYXRlZC1i/eS1haS1mcmVlLXBo/b3RvLmpwZw",
cart:0
},

{
id:10,
name:"Cake",
category:"Bakery",
weight:"500 g",
price:250,
image:"https://imgs.search.brave.com/o_M_Md5pL4uE4BE8sYqA0Uizre8896cBt0qNymIyw3M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jYWtl/bGlua3MuaW4vY2Ru/L3Nob3AvZmlsZXMv/VW50aXRsZWRkZXNp/Z24tMjAyMy0wOC0x/NlQxNTI3MzMuMDk1/LnBuZz92PTE2OTIx/Nzk4Njkmd2lkdGg9/MTQ0NQ",
cart:0
},

{
id:11,
name:"Shampoo",
category:"Personal Care",
weight:"650 ml",
price:180,
image:"https://imgs.search.brave.com/5FisXmp0CxlzoEShAz-4LdTQcypv1mLb7ThLPHTGLOk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzEyL2Q5/LzQxLzEyZDk0MTA1/MGRlNjEyYjExYzVk/OTdjNDMwMDU4YjRm/LmpwZw",
cart:0
},

{
id:12,
name:"Soap",
category:"Personal Care",
weight:"125 g",
price:40,
image:"https://imgs.search.brave.com/cam0-0_kqqbADMr4VhtGjaBdVtx7vCiS9Cu8vj4D3vg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNjc0/ODE0NDMwL3ZlY3Rv/ci9zb2FwLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1mdndu/ekdycDRVWkxlajNQ/WmRJNjNCYTRCMlFr/NTlhanFBdFJrLUJv/Y253PQ",
cart:0
}

];

//  VARIABLES 

let currentCategory="All";

//  DISPLAY PRODUCTS 

function displayProducts(list){

const grid=document.getElementById("productGrid");

grid.innerHTML="";

if(list.length===0){

document.getElementById("noProducts").style.display="block";
return;

}

document.getElementById("noProducts").style.display="none";

list.forEach(product=>{

let button="";

if(product.cart===0){

button=`
<button class="add-btn"
onclick="addToCart(${product.id})">
Add
</button>
`;

}

else{

button=`
<div class="quantity-control">

<button onclick="decrease(${product.id})">-</button>

<span>${product.cart}</span>

<button onclick="increase(${product.id})">+</button>

</div>
`;

}

grid.innerHTML+=`

<div class="card">

<img src="${product.image}">

<div class="card-body">

<h3>${product.name}</h3>

<p class="weight">${product.weight}</p>

<h2 class="price">₹${product.price}</h2>

${button}

</div>

</div>

`;

});

}

//  ADD 

function addToCart(id){

products.find(p=>p.id===id).cart=1;

update();

}

//  INCREASE 

function increase(id){

products.find(p=>p.id===id).cart++;

update();

}

//  DECREASE

function decrease(id){

const product=products.find(p=>p.id===id);

product.cart--;

if(product.cart<0){

product.cart=0;

}

update();

}

//  UPDATE 

function update(){

filterProducts();

updateCart();

}

//  CART 

function updateCart(){

let items=0;
let total=0;

products.forEach(product=>{

items+=product.cart;

total+=product.cart*product.price;

});

document.getElementById("cartCount").innerHTML=items;

document.getElementById("summaryItems").innerHTML=items;

document.getElementById("summaryPrice").innerHTML=total;

if(items>0){

document.getElementById("cartSummary").style.display="flex";

}

else{

document.getElementById("cartSummary").style.display="none";

}

}

//  SEARCH 

document.getElementById("search").addEventListener("keyup",filterProducts);

// CATEGORY 

document.querySelectorAll(".category").forEach(btn=>{

btn.addEventListener("click",()=>{

document.querySelectorAll(".category").forEach(x=>x.classList.remove("active"));

btn.classList.add("active");

currentCategory=btn.dataset.category;

filterProducts();

});

});

//  FILTER 

function filterProducts(){

const text=document.getElementById("search").value.toLowerCase();

const filtered=products.filter(product=>{

const searchMatch=product.name.toLowerCase().includes(text);

const categoryMatch=currentCategory==="All" || product.category===currentCategory;

return searchMatch && categoryMatch;

});

displayProducts(filtered);

}

//  CHECKOUT 

document.getElementById("checkoutBtn").addEventListener("click",()=>{

alert("Order Placed Successfully!");

products.forEach(product=>product.cart=0);

update();

});

//  INITIAL 

displayProducts(products);

updateCart();
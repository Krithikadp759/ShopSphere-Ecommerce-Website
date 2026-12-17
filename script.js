const products = [
 {id:1,name:"Everyday Headphones",category:"Tech",price:2499,tag:"BESTSELLER",rating:"4.9",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"},
 {id:2,name:"Sculpted Ceramic Vase",category:"Home",price:1299,tag:"NEW FIND",rating:"4.8",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85"},
 {id:3,name:"The Daily Tote",category:"Style",price:899,tag:"EVERYDAY PICK",rating:"4.7",image:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=85"},
 {id:4,name:"Soft Morning Candle",category:"Home",price:649,tag:"SMALL JOY",rating:"4.9",image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"},
 {id:5,name:"Minimal Desk Lamp",category:"Home",price:1899,tag:"DESK FAVOURITE",rating:"4.8",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85"},
 {id:6,name:"Classic Wrist Watch",category:"Style",price:3199,tag:"TIMELESS",rating:"4.9",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"},
 {id:7,name:"Hydration Bottle",category:"Wellness",price:599,tag:"ON THE GO",rating:"4.6",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85"},
 {id:8,name:"Wireless Speaker",category:"Tech",price:2799,tag:"GOOD SOUND",rating:"4.8",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"}
];
const $ = (selector) => document.querySelector(selector);
const money = amount => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(amount);
let activeCategory = "All";
let searchTerm = "";
let cart = JSON.parse(localStorage.getItem("shopsphere-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("shopsphere-wishlist") || "[]");
let toastTimer;

function saveState(){
  localStorage.setItem("shopsphere-cart",JSON.stringify(cart));
  localStorage.setItem("shopsphere-wishlist",JSON.stringify(wishlist));
}
function notify(message){
  const toast=$("#toast"); toast.textContent=message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
}
function visibleProducts(){
  let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&p.name.toLowerCase().includes(searchTerm));
  const sort=$("#sortSelect").value;
  if(sort==="low") list.sort((a,b)=>a.price-b.price);
  if(sort==="high") list.sort((a,b)=>b.price-a.price);
  if(sort==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function renderProducts(){
  const list=visibleProducts();
  $("#resultsLine").textContent=`SHOWING ${list.length} OF ${products.length} FINDS`;
  $("#productGrid").innerHTML=list.map(p=>`
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.tag}</span>
        <button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="${wishlist.includes(p.id)?"Remove from":"Add to"} wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button>
        <button class="quick-add" data-add="${p.id}">ADD TO BAG +</button>
      </div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3 class="product-name">${p.name}</h3><div class="product-bottom"><span class="product-price">${money(p.price)}</span><span class="rating">★ ${p.rating}</span></div></div>
    </article>`).join("");
  $("#emptyState").classList.toggle("hidden",list.length!==0);
  $("#productGrid").classList.toggle("hidden",list.length===0);
}
function updateCounts(){
  const count=cart.reduce((sum,item)=>sum+item.quantity,0);
  $("#cartCount").textContent=count; $("#drawerCount").textContent=`(${count})`;
  $("#wishlistCount").textContent=wishlist.length;
}
function addToCart(id){
  const item=cart.find(x=>x.id===id);
  if(item)item.quantity++; else cart.push({id,quantity:1});
  saveState();renderCart();updateCounts();notify("Added to your bag ✦");
}
function toggleWishlist(id){
  wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];
  saveState();renderProducts();updateCounts();notify(wishlist.includes(id)?"Saved to your wishlist ♡":"Removed from wishlist");
}
function renderCart(){
  const container=$("#cartItems");
  if(!cart.length){container.innerHTML='<div class="cart-empty"><div style="font-size:32px">♡</div><p>Your bag is taking a little break.</p><p>Find something lovely to add.</p></div>';}
  else container.innerHTML=cart.map(item=>{
    const p=products.find(x=>x.id===item.id);
    return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-btn" data-remove="${p.id}">Remove</button></div>`;
  }).join("");
  const total=cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.quantity,0);
  $("#cartSubtotal").textContent=money(total);$("#checkoutTotal").textContent=money(total);
}
function changeQuantity(id,change){
  const item=cart.find(x=>x.id===id);if(!item)return;
  item.quantity+=change;if(item.quantity<=0)cart=cart.filter(x=>x.id!==id);
  saveState();renderCart();updateCounts();
}
function openCart(){
  $("#cartDrawer").classList.add("open");$("#overlay").classList.add("show");
  $("#cartDrawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeCart(){
  $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show");
  $("#cartDrawer").setAttribute("aria-hidden","true");document.body.style.overflow="";
}
$("#categoryFilters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]");if(!btn)return;
  activeCategory=btn.dataset.category;
  document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b===btn));renderProducts();
});
$("#productGrid").addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");const wish=e.target.closest("[data-wish]");
  if(add)addToCart(Number(add.dataset.add));if(wish)toggleWishlist(Number(wish.dataset.wish));
});
$("#cartItems").addEventListener("click",e=>{
  const qty=e.target.closest("[data-qty]");const remove=e.target.closest("[data-remove]");
  if(qty)changeQuantity(Number(qty.dataset.qty),Number(qty.dataset.change));
  if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));saveState();renderCart();updateCounts();notify("Item removed");}
});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();renderProducts();});
$("#sortSelect").addEventListener("change",renderProducts);
$("#clearFilters").addEventListener("click",()=>{activeCategory="All";searchTerm="";$("#searchInput").value="";$("#sortSelect").value="featured";document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b.dataset.category==="All"));renderProducts();});
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);$("#continueShopping").addEventListener("click",closeCart);
$("#wishlistJump").addEventListener("click",()=>{activeCategory="All";searchTerm="";$("#searchInput").value="";renderProducts();const first=wishlist.length?products.find(p=>p.id===wishlist[0]):null;document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b.dataset.category==="All"));if(first){$("#searchInput").value=first.name;searchTerm=first.name.toLowerCase();renderProducts();}document.querySelector("#shop").scrollIntoView({behavior:"smooth"});});
$("#checkoutOpen").addEventListener("click",()=>{if(!cart.length){notify("Your bag is empty");return;}closeCart();$("#checkoutDialog").showModal();});
$("#checkoutClose").addEventListener("click",()=>$("#checkoutDialog").close());
$("#checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();if(!e.currentTarget.reportValidity())return;
  const name=new FormData(e.currentTarget).get("name").trim();
  $("#checkoutMessage").textContent=`Thank you, ${name}! Your demo order has been placed. No payment was taken.`;
  cart=[];saveState();renderCart();updateCounts();e.currentTarget.reset();
  setTimeout(()=>{$("#checkoutDialog").close();$("#checkoutMessage").textContent="";notify("Demo order complete ✦");},2300);
});
$("#newsletterForm").addEventListener("submit",e=>{
  e.preventDefault();if(!e.currentTarget.reportValidity())return;
  $("#newsletterMessage").textContent="You're on the list — thanks for stopping by!";e.currentTarget.reset();
});
$("#menuToggle").addEventListener("click",()=>{const open=$("#mainNav").classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open));});
$("#mainNav").addEventListener("click",e=>{if(e.target.tagName==="A"){$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
renderProducts();renderCart();updateCounts();

const products = [
 {id:"field-hoodie",name:"Field Hoodie",category:"layers",categoryName:"Midweight layer",price:64,description:"A comfortable layer for cool starts and late evenings.",badge:"First drop",image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80"},
 {id:"woods-pullover",name:"Woods Pullover",category:"tops",categoryName:"Everyday wear",price:52,description:"Easy to throw on before heading out the door.",badge:"",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80"},
 {id:"camo-leggings",name:"Camo Leggings",category:"layers",categoryName:"Base layer",price:48,description:"A flexible base layer for moving comfortably outdoors.",badge:"",image:"https://images.unsplash.com/photo-1506629905607-d9c297d7f1a6?auto=format&fit=crop&w=900&q=80"},
 {id:"buckhunter-cap",name:"BuckHunter Cap",category:"accessories",categoryName:"Headwear",price:28,description:"A simple everyday cap for the drive and the walk in.",badge:"",image:"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80"},
 {id:"woods-tee",name:"Woods Tee",category:"tops",categoryName:"Everyday wear",price:30,description:"A dependable tee for warm days and layering.",badge:"",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"},
 {id:"cold-morning-quarterzip",name:"Cold Morning Quarter-Zip",category:"layers",categoryName:"Warm layer",price:58,description:"An easy extra layer when the temperature drops.",badge:"",image:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80"}
];
let cart = [];
const money = n => "$" + n.toFixed(2);
const grid = document.getElementById("productGrid");
function renderProducts(filter="all"){
  grid.innerHTML="";
  products.filter(p=>filter==="all"||p.category===filter).forEach(p=>{
    const card=document.createElement("article");card.className="product-card";
    card.innerHTML=`<div class="product-image-wrap">${p.badge?`<span class="product-badge">${p.badge}</span>`:""}<img class="product-image" src="${p.image}" alt="${p.name} product photo" loading="lazy"></div><div class="product-details"><span class="product-category">${p.categoryName}</span><div class="product-title-row"><span class="product-title">${p.name}</span><span class="product-price">${money(p.price)}</span></div><p class="product-desc">${p.description}</p><div class="product-actions"><select class="size-select" aria-label="Choose size for ${p.name}"><option value="">Choose size</option><option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>2XL</option></select><button class="add-button" data-add="${p.id}">Add to bag +</button></div></div>`;
    grid.appendChild(card);
  });
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)}));
grid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(!btn)return;const card=btn.closest(".product-card"),size=card.querySelector("select").value;if(!size){card.querySelector("select").focus();card.querySelector("select").style.borderColor="#9b694f";return}const p=products.find(x=>x.id===btn.dataset.add);cart.push({...p,size,cartId:Date.now()+Math.random()});renderCart();btn.textContent="Added ✓";setTimeout(()=>btn.textContent="Add to bag +",1000)});
const overlay=document.getElementById("cartOverlay");
function openCart(){overlay.hidden=false;document.body.style.overflow="hidden"}
function closeCart(){overlay.hidden=true;document.body.style.overflow=""}
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);document.getElementById("closeCartX").addEventListener("click",closeCart);
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){cart=cart.filter(x=>x.cartId!==Number(b.dataset.remove));renderCart()}});
function renderCart(){
 document.getElementById("cartCount").textContent=cart.length;document.getElementById("cartCountDrawer").textContent=`(${cart.length})`;
 document.getElementById("cartSubtotal").textContent=money(cart.reduce((s,p)=>s+p.price,0));
 const box=document.getElementById("cartItems");
 if(!cart.length){box.innerHTML='<p class="empty-cart">Your bag is empty. Find something for your next morning out.</p>';return}
 box.innerHTML=cart.map(p=>`<div class="cart-line"><div><strong>${p.name}</strong><small>Size: ${p.size} · ${money(p.price)}</small><button class="remove-item" data-remove="${p.cartId}">Remove</button></div><strong>${money(p.price)}</strong></div>`).join("");
}
document.getElementById("checkoutButton").addEventListener("click",()=>{document.getElementById("checkoutNote").textContent="Online payment is not connected yet. Before launch, connect a payment provider (such as Stripe) and a secure checkout backend. No payment has been taken.";});
document.getElementById("storyForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("formStatus").textContent="The form looks good, but this preview does not send submissions yet. Connect a form service before publishing so your stories reach you.";});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav"),isOpen=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(isOpen));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{document.getElementById("mainNav").classList.remove("open");document.getElementById("menuToggle").setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();

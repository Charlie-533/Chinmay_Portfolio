// Shared navigation and page interactions for FoodieHub.
let selectedCategory = "All";

const dishes = [
  {id:1,name:"Classic Burger",category:"Main",price:199,description:"Juicy patty, crisp lettuce and house sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"},
  {id:2,name:"Italian Pizza",category:"Pizza",price:299,description:"Golden crust with fresh toppings.",image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800"},
  {id:3,name:"Garden Salad",category:"Sides",price:149,description:"A fresh mix of seasonal vegetables.",image:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"},
  {id:4,name:"Paneer Tikka",category:"Main",price:249,description:"Spiced paneer grilled to perfection.",image:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800"},
  {id:5,name:"Chocolate Dessert",category:"Dessert",price:159,description:"A rich chocolate treat.",image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800"},
  {id:6,name:"Fresh Lemonade",category:"Drinks",price:89,description:"Cool, refreshing and freshly made.",image:"https://images.unsplash.com/photo-1513558161293-calf765edc35?w=800"}
];

function toggleMenu(){
  const nav=document.getElementById("navLinks");
  if(nav) nav.classList.toggle("show");
}

function getCart(){
  try{return JSON.parse(localStorage.getItem("foodiehubCart")||"[]");}
  catch(error){return [];}
}
function saveCart(cart){
  localStorage.setItem("foodiehubCart",JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount(){
  const count=document.getElementById("cartCount");
  if(count) count.textContent=getCart().reduce((sum,item)=>sum+item.quantity,0);
}
function addToCart(id){
  const dish=dishes.find(item=>item.id===id);
  if(!dish)return;
  const cart=getCart();
  const existing=cart.find(item=>item.id===id);
  if(existing)existing.quantity+=1;
  else cart.push({id:dish.id,name:dish.name,price:dish.price,quantity:1});
  saveCart(cart);
  alert(dish.name+" added to your cart.");
}
function showCart(){
  const cart=getCart();
  if(cart.length===0){alert("Your cart is empty. Add a dish from the menu.");return;}
  const lines=cart.map(item=>`${item.name} x ${item.quantity} = ₹${item.price*item.quantity}`).join("\\n");
  const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  alert("YOUR FOODIEHUB CART\\n\\n"+lines+"\\n\\nTotal: ₹"+total+"\\n\\nThis is a frontend demo; no online payment is processed.");
}
function setCategory(category,button){
  selectedCategory=category;
  document.querySelectorAll(".filter-btn").forEach(btn=>btn.classList.remove("active"));
  if(button)button.classList.add("active");
  renderMenu();
}
function renderMenu(){
  const grid=document.getElementById("menuGrid");
  if(!grid)return;
  const search=(document.getElementById("menuSearch")?.value||"").toLowerCase().trim();
  const filtered=dishes.filter(dish=>(selectedCategory==="All"||dish.category===selectedCategory)&&dish.name.toLowerCase().includes(search));
  if(filtered.length===0){grid.innerHTML='<p class="empty-state">No dishes found. Try another search.</p>';return;}
  grid.innerHTML=filtered.map(dish=>`
    <article class="food-card">
      <img src="${dish.image}" alt="${dish.name}">
      <div class="card-body">
        <h3>${dish.name}</h3><p>${dish.description}</p>
        <div class="card-bottom"><strong>₹${dish.price}</strong><span class="muted">${dish.category}</span></div>
        <button class="btn add-btn" type="button" onclick="addToCart(${dish.id})">Add to Cart</button>
      </div>
    </article>`).join("");
}
function setupForms(){
  const reservation=document.getElementById("reservationForm");
  if(reservation){
    const dateInput=document.getElementById("bookingDate");
    if(dateInput){
      const today=new Date();
      const localDate=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
      dateInput.min=localDate;
    }
    reservation.addEventListener("submit",function(event){
      event.preventDefault();
      if(!reservation.reportValidity())return;
      const data=Object.fromEntries(new FormData(reservation).entries());
      localStorage.setItem("foodiehubReservation",JSON.stringify(data));
      document.getElementById("reservationMessage").textContent="Thank you! Your reservation request has been saved in this browser.";
      reservation.reset();
    });
  }
  const contact=document.getElementById("contactForm");
  if(contact){
    contact.addEventListener("submit",function(event){
      event.preventDefault();
      if(!contact.reportValidity())return;
      const messages=JSON.parse(localStorage.getItem("foodiehubMessages")||"[]");
      messages.push({...Object.fromEntries(new FormData(contact).entries()),submittedAt:new Date().toISOString()});
      localStorage.setItem("foodiehubMessages",JSON.stringify(messages));
      document.getElementById("contactMessage").textContent="Thank you! Your message has been saved in this browser demo.";
      contact.reset();
    });
  }
}
document.addEventListener("DOMContentLoaded",function(){
  const year=document.getElementById("year");
  if(year)year.textContent=new Date().getFullYear();
  renderMenu();
  updateCartCount();
  setupForms();
});

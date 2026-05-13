// ---------- عناصر الصفحة ---------- //
let cartIcon = document.querySelector("#cart-icon");
let cart = document.querySelector(".cart");
let closeCart = document.querySelector("#close-cart");
 let cartContent = document.querySelector(".cart-content");
let totalPriceEl = document.querySelector(".total-price"); 
//open cart
cartIcon.onclick = () => {
  cart.classList.add("active");
};

//close cart
closeCart.onclick = () => {
  cart.classList.remove("active");
};

/* cart working js */
/*if(document.readyState=="loading"){
  document.addEventListener("DOMContentLoaded",ready);

}else{
  ready();
}
//making function
/*function ready(){
  //removes item from cart 
 /* var removeCartButtons =document.getElementsByClassName('cart-remove')
  console.log(removeCartButtons)
  for(var i=0 ; i<removeCartButtons.length;i++){
    var button=removeEventListener('click' removeCartItem)
  }
}

//* / ---------- فتح وغلق الكارت ---------- //
/* cartIcon.onclick = () => {
  cart.classList.add("active");
};
closeCart.onclick = () => {
  cart.classList.remove("active");
}; */

// ---------- إضافة للكارتر ---------- //
let addCartBtns = document.querySelectorAll(".add-cart");

addCartBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let productBox = e.target.closest(".product-box");
    let title = productBox.querySelector(".product-title").innerText;
    let price = productBox.querySelector(".price").innerText;
    let imgSrc = productBox.querySelector(".product-img").src;

    addProductToCart(title, price, imgSrc);
    updateTotal();
  });
});

function addProductToCart(title, price, imgSrc) {
  let cartItemsNames = cartContent.querySelectorAll(".cart-product-title");
  for (let name of cartItemsNames) {
    if (name.innerText === title) {
      alert("This item is already in the cart!");
      return;
    }
  }

  let cartBox = document.createElement("div");
  cartBox.classList.add("cart-box");
  cartBox.innerHTML = `
    <img src="${imgSrc}" alt="${title}" class="cart-img">
    <div class="detail-box">
      <div class="cart-product-title">${title}</div>
      <div class="cart-price">${price}</div>
      <input type="number" value="1" class="cart-quantity">
    </div>
    <i class='bx bxs-trash-alt cart-remove'></i>
  `;

  cartContent.append(cartBox); 

  // حذف عنصر
   cartBox.querySelector(".cart-remove").addEventListener("click", () => {
    cartBox.remove();
    updateTotal();
  }); 

  // تغيير الكمية
   cartBox.querySelector(".cart-quantity").addEventListener("change", (e) => {
    if (isNaN(e.target.value) || e.target.value <= 0) {
      e.target.value = 1;
    }
    updateTotal();
  });
}
 
// ---------- تحديث المجموع ---------- //
function updateTotal() {
  let cartBoxes = cartContent.querySelectorAll(".cart-box");
  let total = 0;

  cartBoxes.forEach((box) => {
    let priceEl = box.querySelector(".cart-price");
    let quantityEl = box.querySelector(".cart-quantity");

    let price = parseFloat(priceEl.innerText.replace("$", ""));
    let quantity = quantityEl.value;
    total += price * quantity;
  });

  totalPriceEl.innerText = "$" + total;
} 

// ---------- Dark/Light Mode ---------- //
 const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
 
// تحميل الوضع من localStorage/*
modeBtn.onclick = function () {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    modeBtn.innerHTML = "☀️ Light Mode";
  } else {
    modeBtn.innerHTML = "🌙 Dark Mode";
  }
};

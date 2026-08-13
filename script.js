console.log("JavaScript is working");

// =======================
// VARIABLES
// =======================

let cart = [];
let cartCount = 0;

// =======================
// ELEMENTS
// =======================

const addButtons = document.querySelectorAll(".add-btn");
const cartItems = document.getElementById("cartItems");
const cartCountElement = document.getElementById("cart-count");

const cartSidebar = document.getElementById("cartSidebar");
const cartIcon = document.querySelector(".cart-icon");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");

// =======================
// OPEN CART
// =======================

cartIcon.addEventListener("click", () => {

    cartSidebar.classList.add("active");
    overlay.classList.add("active");

});

// =======================
// CLOSE CART
// =======================

closeCart.addEventListener("click", () => {

    cartSidebar.classList.remove("active");
    overlay.classList.remove("active");

});

overlay.addEventListener("click", () => {

    cartSidebar.classList.remove("active");
    overlay.classList.remove("active");

});

// =======================
// ADD TO CART
// =======================

addButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const productCard = button.closest(".product-card");

        const productName =
            productCard.querySelector("h3").innerText;

        const productImage =
            productCard.querySelector("img").src;

        const productPrice =
            productCard.querySelector(".price").innerText;

        const item = {

            name: productName,
            image: productImage,
            price: productPrice,
            qty: 1

        };

        cart.push(item);

        cartCount++;

        cartCountElement.innerText = cartCount;

        displayCart();

    });

});
// =======================
// DISPLAY CART
// =======================

function displayCart() {

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        cartItems.innerHTML += `

        <div class="cart-item">

            <div class="cart-left">

                <img src="${item.image}" alt="">

                <div class="cart-details">

                    <h4>${item.name}</h4>

                    <p>250g</p>

                    <span class="remove"
                        onclick="removeItem(${index})">
                        🗑 Remove
                    </span>

                </div>

            </div>

            <div class="cart-quantity">

                <button onclick="decrease(${index})">-</button>

                <span>${item.qty}</span>

                <button onclick="increase(${index})">+</button>

            </div>

            <div class="cart-price">

                <h4>${item.price}</h4>

            </div>

        </div>

        `;

    });

}
// =======================
// INCREASE QUANTITY
// =======================

function increase(index) {

    cart[index].qty++;

    displayCart();

}


// =======================
// DECREASE QUANTITY
// =======================

function decrease(index) {

    if (cart[index].qty > 1) {

        cart[index].qty--;

    } else {

        removeItem(index);

        return;

    }

    displayCart();

}


// =======================
// REMOVE PRODUCT
// =======================

function removeItem(index) {

    cart.splice(index, 1);

    cartCount--;

    if (cartCount < 0) {

        cartCount = 0;

    }

    cartCountElement.innerText = cartCount;

    displayCart();

}
// =======================
// TOTAL & FREE DELIVERY
// =======================

const totalPrice = document.getElementById("totalPrice");
const deliveryMsg = document.getElementById("deliveryMsg");


function updateCart() {

    let total = 0;

    cart.forEach((item) => {

        total += Number(item.price.replace("$", "")) * item.qty;

    });

    totalPrice.innerText = total.toFixed(2);

    if (total >= 10) {

        deliveryMsg.innerHTML =
            "✅ You've got <b>FREE delivery.</b>";

    } else {

        let left = (10 - total).toFixed(2);

        deliveryMsg.innerHTML =
            `Add <b>$${left}</b> more to get FREE delivery.`;

    }

}
// =======================
// CONTINUE SHOPPING & UPDATE CART
// =======================

const continueBtn = document.getElementById("continueShoppingBtn");
const updateBtn = document.getElementById("updateCartBtn");

continueBtn.addEventListener("click", function () {

    // Sidebar Close
    cartSidebar.classList.remove("active");

    // Overlay Close
    overlay.classList.remove("active");

});

updateBtn.addEventListener("click", function () {

    // Total Update
    updateCart();

    // Message
    alert("Cart Updated Successfully");

});


// =======================
// UPDATE DISPLAY
// =======================

const oldDisplay = displayCart;

displayCart = function () {

    oldDisplay();
    updateCart();

};

// HERO SLIDER
// =======================

const slider = document.getElementById('imageSlider');
const images = slider.querySelectorAll('img');
let currentIndex = 0;
const totalImages = images.length;

function autoSlide() {
    currentIndex = (currentIndex + 1) % totalImages;
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// દરેક 3.5 સેકન્ડે સ્લાઈડર બદલાશે
setInterval(autoSlide, 3500);

// =======================
// WISHLIST
// =======================

let wishlist = [];

const wishlistSidebar = document.getElementById("wishlistSidebar");
const wishlistItems = document.getElementById("wishlistItems");
const wishlistCount = document.getElementById("wishlist-count");

// Wishlist Count
function updateWishlistCount() {
    wishlistCount.innerText = wishlist.length;
}

// Open Wishlist
wishlistIconBtn.addEventListener("click", () => {

    wishlistSidebar.classList.add("active");
    overlay.classList.add("active");
    renderWishlist();

});

// Close Wishlist
closeWishlist.addEventListener("click", () => {

    wishlistSidebar.classList.remove("active");
    overlay.classList.remove("active");

});

// Show Wishlist
function renderWishlist() {

    wishlistItems.innerHTML = "";

    wishlist.forEach((item, index) => {

        wishlistItems.innerHTML += `
        <div class="wishlist-item">

            <img src="${item.image}">

            <div>
                <h4>${item.name}</h4>
                <p>${item.price}</p>

                <button onclick="addToCartFromWishlist(${index})">
                    Add to Cart
                </button>
            </div>

            <button onclick="removeFromWishlist(${index})">
                🗑
            </button>

        </div>
        `;

    });

}

// Heart Click
document.querySelectorAll(".heart-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        const card = btn.closest(".product-card");

        const item = {

            name: card.querySelector("h3").innerText,
            image: card.querySelector("img").src,
            price: card.querySelector(".price").innerText

        };

        const index = wishlist.findIndex(p => p.name === item.name);

        if (index == -1) {

            wishlist.push(item);
            btn.innerHTML = "❤️";

        } else {

            wishlist.splice(index, 1);
            btn.innerHTML = "🤍";

        }

        updateWishlistCount();

    });

});

// Remove
function removeFromWishlist(index) {

    wishlist.splice(index, 1);

    updateWishlistCount();

    renderWishlist();

}
const signupBtn = document.getElementById("signupBtn");
const signupOverlay = document.getElementById("signupOverlay");
const closeSignup = document.getElementById("closeSignup");

// Open Popup
signupBtn.addEventListener("click", function () {
    signupOverlay.style.display = "flex";
});

// Close Popup
closeSignup.addEventListener("click", function () {
    signupOverlay.style.display = "none";
});

// Close when clicking outside popup
signupOverlay.addEventListener("click", function (e) {
    if (e.target === signupOverlay) {
        signupOverlay.style.display = "none";
    }
});
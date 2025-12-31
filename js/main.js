(function ($) {
    "use strict";

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 40) {
            $('.navbar').addClass('sticky-top');
        } else {
            $('.navbar').removeClass('sticky-top');
        }
    });
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });


    // Modal Video
    $(document).ready(function () {
        var $videoSrc;
        $('.btn-play').click(function () {
            $videoSrc = $(this).data("src");
        });
        console.log($videoSrc);

        $('#videoModal').on('shown.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
        })

        $('#videoModal').on('hide.bs.modal', function (e) {
            $("#video").attr('src', $videoSrc);
        })
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });

   // Testimonials carousel
   $(".testimonial-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1500,
    margin: 45,
    dots: true,
    loop: true,
    center: true,
    responsive: {
        0:{
            items:1
        },
        576:{
            items:1
        },
        768:{
            items:2
        },
        992:{
            items:3
        }
    }
});

})(jQuery);



document.addEventListener("DOMContentLoaded", function () {
var videoModal = document.getElementById("videoModal");
var videoFrame = document.getElementById("videoFrame");

videoModal.addEventListener("show.bs.modal", function (event) {
    var button = event.relatedTarget; 
    var videoSrc = button.getAttribute("data-src"); 
    videoFrame.src = videoSrc;
});

videoModal.addEventListener("hidden.bs.modal", function () {
    videoFrame.src = "";
});
});

document.addEventListener("DOMContentLoaded", function () {
var videoModal = document.getElementById("videoModal");
var videoFrame = document.getElementById("videoFrame");

videoModal.addEventListener("show.bs.modal", function (event) {
    var button = event.relatedTarget; // Button that triggered the modal
    var videoSrc = button.getAttribute("data-src"); // Get video URL
    videoFrame.src = videoSrc + "?autoplay=1"; // Autoplay the video
});

videoModal.addEventListener("hidden.bs.modal", function () {
    videoFrame.src = ""; // Stop video when modal is closed
});
});




document.addEventListener("DOMContentLoaded", function () {
var videoModal = document.getElementById("videoModal");
var videoFrame = document.getElementById("videoFrame");

videoModal.addEventListener("show.bs.modal", function (event) {
    var button = event.relatedTarget; // Button that triggered the modal
    var videoSrc = button.getAttribute("data-src"); // Get video URL
    videoFrame.src = videoSrc + "?autoplay=1"; // Autoplay the video
});

videoModal.addEventListener("hidden.bs.modal", function () {
    videoFrame.src = ""; // Stop video when modal is closed
});
});


    
    <script>
    // Initialize cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function addToCart(name, price, image) {
        // Create product object
        let product = { name, price, image };

        // Add to cart array
        cart.push(product);

        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));

        alert(name + " added to cart!");
    }
</script>



// cart/cart.js

// Function to render cart items
function renderCart() {
  const cartContainer = document.getElementById('cart-items');
  const totalPriceContainer = document.getElementById('total-price');
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  cartContainer.innerHTML = ''; // Clear existing cart items

  if (cart.length === 0) {
      cartContainer.innerHTML = '<p class="empty-cart">Your cart is empty!</p>';
      totalPriceContainer.innerText = `Total: ₹0`;
      return;
  }

  let totalPrice = 0;

  cart.forEach((item, index) => {
      totalPrice += item.price * item.quantity;

      const cartItem = document.createElement('div');
      cartItem.classList.add('cart-item');
      cartItem.innerHTML = `
          <img src="${item.image}" alt="${item.name}" class="cart-item-image">
          <div class="cart-item-details">
              <h3>${item.name}</h3>
              <p>Price: ₹${item.price}</p>
              <div class="quantity-control">
                  <button onclick="decreaseQuantity(${index})">-</button>
                  <span>${item.quantity}</span>
                  <button onclick="increaseQuantity(${index})">+</button>
              </div>
          </div>
          <button class="delete-btn" onclick="removeFromCart(${index})">🗑️</button>
      `;

      cartContainer.appendChild(cartItem);
  });

  totalPriceContainer.innerText = `Total: ₹${totalPrice}`;
}

// Function to increase quantity
function increaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart[index].quantity += 1;
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

// Function to decrease quantity
function decreaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (cart[index].quantity > 1) {
      cart[index].quantity -= 1;
  } else {
      cart.splice(index, 1); // If quantity is 0, remove the item
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

// Function to remove item from cart
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
}

// Call renderCart on page load
window.addEventListener('load', renderCart);




let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - ₹${item.price}`;
        cartItems.appendChild(li);
    });
    cartTotal.textContent = total;
}

function redirectToOrderPage(productName, price) {
    const encodedProductName = encodeURIComponent(productName);
    const encodedPrice = encodeURIComponent(price);
    window.location.href = `order.html?product=${encodedProductName}&price=${encodedPrice}`;
}

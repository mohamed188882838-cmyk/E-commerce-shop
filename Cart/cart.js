let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
let total = 0;
let subtotal = 0;
let cartItemsContainer = [];


function updateCart() {
  cartItemsContainer = document.getElementById('cart-items');
  cartItemsContainer.innerHTML = '';
  total = 0;

  cartItems.forEach(item => {
    item.quantity = parseInt(item.quantity) || 1;
    item.price = parseFloat(item.price) || 0;

    subtotal = item.price * item.quantity;
    subtotal = isNaN(subtotal) ? 0 : subtotal;

    let itemDiv = document.createElement('div');
    itemDiv.classList.add('cart-item', 'row', 'align-items-center');
    itemDiv.innerHTML = `
      <div class="col-12 col-md-3">
        <img src="${item.image}" alt="${item.title}" class="img-fluid" />
      </div>
      <div class="col-12 col-md-6 cart-item-details">
        <p>${item.title}</p>
        <p>Price: $${item.price}</p>
        <p>Quantity: 
          <button onclick="decreaseQuantity(${item.id})">-</button>${item.quantity}
          <button onclick="increaseQuantity(${item.id})">+</button>
        </p>
        <p>Subtotal: $${subtotal.toFixed(2)}</p>
      </div>
      <div class="col-12 col-md-3">
        <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;

    cartItemsContainer.appendChild(itemDiv);

    total += subtotal;
  });

  document.getElementById('total-price').innerText = total.toFixed(2);
}


function addItemToCart(newItem) {
  
  let existingItem = cartItems.find(item => item.id === newItem.id);

  if (existingItem) {
    
    existingItem.quantity += newItem.quantity || 1;
  } else {
    
    cartItems.push(newItem);
  }

  localStorage.setItem('cart', JSON.stringify(cartItems));
  updateCart();
}


function increaseQuantity(id) {
  let item = cartItems.find(item => item.id === id);
  if (item) {
    item.quantity++;
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateCart();
  }
}

function decreaseQuantity(id) {
  let item = cartItems.find(item => item.id === id);
  if (item && item.quantity > 1) {
    item.quantity--;
    localStorage.setItem('cart', JSON.stringify(cartItems));
    updateCart();
  }
}


function removeItem(id) {
  cartItems = cartItems.filter(item => item.id !== id);
  localStorage.setItem('cart', JSON.stringify(cartItems));
  updateCart();
}

window.onload = function () {
  updateCart();
};

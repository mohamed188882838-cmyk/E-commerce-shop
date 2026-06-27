window.onload = function () {
  let storedCart = localStorage.getItem("cart");
  if (storedCart) {
    cartItems = JSON.parse(storedCart);
    updateCartCount();
  } else {
    cartItems = [];
    updateCartCount();
  }

  if (localStorage.getItem("userEmail") && localStorage.getItem("userPassword")) {
    products();
  }
};

function updateCartCount() {
  count.textContent = cartItems.length;
  localStorage.setItem("cartCount", cartItems.length);
}

async function products() {
  let data = await fetch(`https://fakestoreapi.com/products`);
  let result = await data.json();
  display(result);
}

function display(data) {

  let cartona = ``;
  for (let i = 0; i < data.length; i++) {
    cartona += `
      <div class="col mb-5">
        <div class="card h-100">
          <img class="card-img-top w-100 h-75 p-5" src="${data[i].image}" alt="${data[i].description}" />
          <div class="card-body p-4">
            <div class="text-center">
              <h5 class="fw-bolder">${data[i].title}</h5>
              $${data[i].price}
            </div>
          </div>
          <div class="card-footer p-4 pt-0 border-top-0 bg-transparent">
            <div class="text-center">
              <a class="btn btn-outline-dark mt-auto" id="add_card${i}" href="#">Add to cart</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("data").innerHTML = cartona;

  for (let i = 0; i < data.length; i++) {
    let add_card = document.getElementById(`add_card${i}`);
    add_card.addEventListener("click", function () {
      cartItems.push(data[i]);
      localStorage.setItem("cart", JSON.stringify(cartItems));
      updateCartCount();
    });
  }
}


var btn_black = document.getElementById("btn_black");
btn_black.addEventListener("click", function () {
  window.open('/cart/cart.html', '_blank');
});

let links = document.getElementById("links");
let user = document.getElementById("user");
let userName = localStorage.getItem("userName");
let cartSection = document.getElementById("cart");
let logOut = document.getElementById("logOut");

if (localStorage.getItem("userName")) {
  links.remove();
  user.classList.remove("d-none");
  user.innerHTML = userName;
  cartSection.classList.remove("d-none");
  logOut.classList.remove("d-none");
}

logOut.addEventListener("click", function () {
  localStorage.clear();
  setTimeout(() => {
    window.location.reload();
  }, 1000);
});

let loginBtn = document.getElementById('login-Btn'); 
loginBtn.addEventListener('click', function (params) {
  location = '/Login/login.html'
})
let regBtn = document.getElementById('reg-Btn');

regBtn.addEventListener('click' , function () {
  location = '/Register/register.html'
})
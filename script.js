let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  total += price;
  updateCart();
}

function updateCart() {
  const list = document.getElementById("cart-items");
  const count = document.getElementById("cart-count");
  const totalDisplay = document.getElementById("total");

  list.innerHTML = "";

  cart.forEach((item, i) => {
    let li = document.createElement("li");
    li.innerHTML = `${item.name} - ₱${item.price}
    <button onclick="removeItem(${i})">Remove</button>`;
    list.appendChild(li);
  });

  count.innerText = "Cart: " + cart.length;
  totalDisplay.innerText = "Total: ₱" + total;
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for your purchase 💖 Total: ₱" + total);
    cart = [];
    total = 0;
    updateCart();
  }
}
let cart = [];
let total = 0;

function buyItem(itemName, itemPrice) {
  cart.push({ name: itemName, price: itemPrice });
  total += itemPrice;

  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");

  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartList.appendChild(li);
  });

  totalDisplay.textContent = total.toFixed(2);
}

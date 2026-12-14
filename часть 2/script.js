function addToCart(value) {
  const ul = document.getElementById('cart');
  const li = document.createElement('li');
  li.textContent = value;
  ul.appendChild(li);
}

function addDelete() {
  const ul = document.getElementById('cart');
  const li = ul.querySelector('li');
  if (li) {
    li.remove();
  }
}
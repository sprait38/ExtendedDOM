const contentEL = document.querySelector('.cart');
const products = [100, 500, 250, 750, 300];

function render(list) {
  contentEL.innerHTML = '';
  for (let i = 0; i < list.length; i++) {
    const li = document.createElement('li');
    li.textContent = list[i];
    contentEL.append(li);
  }
}

function sortAscending() {
  render([...products].sort((a, b) => a - b));
}

function sortDescending() {
  render([...products].sort((a, b) => b - a));
}

render(products);
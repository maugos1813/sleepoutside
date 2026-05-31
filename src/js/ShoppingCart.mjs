import { renderListWithTemplate } from './utils.mjs';

function cartItemTemplate(item) {
  const imageSrc = item.Images.PrimaryMedium;

  return `<li class="cart-card divider">
  <a href="javascript:void(0)" class="cart-card__image">
    <img src="${imageSrc}" alt="${item.Name}" />
  </a>
  <a href="javascript:void(0)">
    <h2 class="card__name">${item.Name}</h2>
  </a>
  <p class="cart-card__color">${item.Colors[0].ColorName}</p>
  <p class="cart-card__quantity">qty: 1</p>
  <p class="cart-card__price">$${item.FinalPrice}</p>
</li>`;
}

export default class ShoppingCart {
  constructor(key, listElement) {
    this.key = key;
    this.listElement = listElement;
  }

  init() {
    const cartItems = JSON.parse(localStorage.getItem(this.key)) || [];
    if (!cartItems || cartItems.length === 0) {
      this.listElement.innerHTML = '<p>Your cart is empty.</p>';
      return;
    }
    this.renderCart(cartItems);
    this.renderTotal(cartItems);
  }

  renderCart(cartItems) {
    renderListWithTemplate(cartItemTemplate, this.listElement, cartItems);
  }

  renderTotal(cartItems) {
    const total = cartItems.reduce((sum, item) => sum + item.FinalPrice, 0);
    const totalElement = document.querySelector('#cart-total');
    if (totalElement) {
      totalElement.textContent = `$${total.toFixed(2)}`;
    }
  }
}
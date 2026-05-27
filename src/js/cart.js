

import { loadHeaderFooter } from './utils.mjs';
import ShoppingCart from './ShoppingCart.mjs';

const cart = new ShoppingCart(
  'so-cart',
  document.querySelector('.product-list')
);

cart.init();
loadHeaderFooter();
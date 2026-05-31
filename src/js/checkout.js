import { loadHeaderFooter } from './utils.mjs';
import CheckoutProcess from './CheckoutProcess.mjs';

async function init() {
  await loadHeaderFooter();
  
  const checkout = new CheckoutProcess('so-cart', '#order-summary');
  checkout.init();

  document.querySelector('[name="zip"]').addEventListener('input', () => {
    checkout.calculateOrderTotal();
  });

  document.querySelector('#checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const myForm = document.forms[0];
    const chk_status = myForm.checkValidity();
    myForm.reportValidity();
    if (chk_status) {
      await checkout.checkout(e.target);
    }
  });
}

init();
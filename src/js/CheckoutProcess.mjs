import { getLocalStorage } from './utils.mjs';

function packageItems(items) {
  return items.map((item) => ({
    id: item.Id,
    name: item.Name,
    price: item.FinalPrice,
    quantity: 1,
  }));
}

function formDataToJSON(formElement) {
  const formData = new FormData(formElement);
  const convertedJSON = {};
  formData.forEach(function (value, key) {
    convertedJSON[key] = value;
  });
  return convertedJSON;
}

export default class CheckoutProcess {
  constructor(key, outputSelector) {
    this.key = key;
    this.outputSelector = outputSelector;
    this.list = [];
    this.itemTotal = 0;
    this.shipping = 0;
    this.tax = 0;
    this.orderTotal = 0;
  }

  init() {
    this.list = getLocalStorage(this.key);
    this.calculateItemSubTotal();
  }

  calculateItemSubTotal() {
    console.log('outputSelector:', this.outputSelector);
    console.log('num-items element:', document.querySelector(`${this.outputSelector} #num-items`));
    console.log('list:', this.list);



    this.itemTotal = this.list.reduce((sum, item) => sum + item.FinalPrice, 0);

    document.querySelector(`${this.outputSelector} #num-items`).innerText = this.list.length;
    document.querySelector(`${this.outputSelector} #subtotal`).innerText = `$${this.itemTotal.toFixed(2)}`;
  }

  calculateOrderTotal() {
    this.tax = this.itemTotal * 0.06;
    this.shipping = this.list.length > 0 ? 10 + (this.list.length - 1) * 2 : 0;
    this.orderTotal = this.itemTotal + this.tax + this.shipping;

    this.displayOrderTotals();
  }

  displayOrderTotals() {
    document.querySelector(`${this.outputSelector} #tax`).innerText = `$${this.tax.toFixed(2)}`;
    document.querySelector(`${this.outputSelector} #shipping`).innerText = `$${this.shipping.toFixed(2)}`;
    document.querySelector(`${this.outputSelector} #order-total`).innerText = `$${this.orderTotal.toFixed(2)}`;
  }

  async checkout(form) {
    const orderData = formDataToJSON(form);
    orderData.orderDate = new Date().toISOString();
    orderData.orderTotal = this.orderTotal.toFixed(2);
    orderData.tax = this.tax.toFixed(2);
    orderData.shipping = this.shipping;
    orderData.items = packageItems(this.list);

    console.log('Order data:', orderData);

    const url = 'https://wdd330-backend.onrender.com/checkout';
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    };

    const response = await fetch(url, options);
    const data = await response.json();
    console.log('Server response:', data);
    return data;
  }
}
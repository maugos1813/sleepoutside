import { renderListWithTemplate } from './utils.mjs';
import ExternalServices from './ExternalServices.mjs';

function productCardTemplate(product) {
  return `<li class="product-card">
    <a href="/product_pages/?product=${product.Id}">
      <img src="${product.Images.PrimaryMedium}" alt="Image of ${product.Name}" />
      <h3 class="card__brand">${product.Brand.Name}</h3>
      <h2 class="card__name">${product.Name}</h2>
      <p class="product-card__price">$${product.FinalPrice}</p>
    </a>
    <button class="quick-view-btn" data-id="${product.Id}">Quick View</button>
  </li>`;
}

function quickViewModal(product) {
  return `
    <div class="modal-overlay" id="quick-view-overlay">
      <div class="modal-content">
        <button class="modal-close" id="modal-close">X</button>
        <img src="${product.Images.PrimaryLarge}" alt="${product.Name}" />
        <h3>${product.Brand.Name}</h3>
        <h2>${product.NameWithoutBrand}</h2>
        <p class="product-card__price">$${product.FinalPrice}</p>
        <p>${product.Colors?.[0]?.ColorName || ''}</p>
        <a href="/product_pages/?product=${product.Id}" class="button">View Full Details</a>
      </div>
    </div>
  `;
}

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
  }

  async init() {
    const list = await this.dataSource.getData(this.category);
    this.renderList(list);
    document.querySelector('.products h2').textContent = `Top Products: ${this.category}`;
    this.setupQuickView();
  }

  renderList(list) {
    renderListWithTemplate(productCardTemplate, this.listElement, list);
  }

  setupQuickView() {
    this.listElement.addEventListener('click', async (e) => {
      if (e.target.classList.contains('quick-view-btn')) {
        const productId = e.target.dataset.id;
        const externalServices = new ExternalServices();
        const product = await externalServices.findProductById(productId);
        this.showModal(product);
      }
    });
  }

  showModal(product) {
    const existing = document.getElementById('quick-view-overlay');
    if (existing) existing.remove();

    document.body.insertAdjacentHTML('beforeend', quickViewModal(product));

    document.getElementById('modal-close').addEventListener('click', () => {
      document.getElementById('quick-view-overlay').remove();
    });

    document.getElementById('quick-view-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'quick-view-overlay') {
        document.getElementById('quick-view-overlay').remove();
      }
    });
  }
}
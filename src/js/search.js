import ExternalServices from './ExternalServices.mjs';
import { loadHeaderFooter, getParam, renderListWithTemplate } from './utils.mjs';

loadHeaderFooter();

const baseURL = import.meta.env.VITE_SERVER_URL;

async function searchProducts(query) {
  const dataSource = new ExternalServices();
  const categories = ['tents', 'backpacks', 'sleeping-bags', 'hammocks'];

  // trae todas las categorías en paralelo
  const results = await Promise.all(
    categories.map(cat => dataSource.getData(cat))
  );

  // aplana el array y filtra por query
  const allProducts = results.flat();
  const q = query.toLowerCase();
  return allProducts.filter(product =>
    product.Name.toLowerCase().includes(q) ||
    product.Brand.Name.toLowerCase().includes(q)
  );
}

function productCardTemplate(product) {
  return `<li class="product-card">
    <a href="/product_pages/?product=${product.Id}">
      <img src="${product.Images.PrimaryMedium}" alt="Image of ${product.Name}" />
      <h3 class="card__brand">${product.Brand.Name}</h3>
      <h2 class="card__name">${product.Name}</h2>
      <p class="product-card__price">$${product.FinalPrice}</p>
    </a>
  </li>`;
}

const query = getParam('query');
const listElement = document.querySelector('.product-list');
const heading = document.querySelector('.products h2');

if (query) {
  heading.textContent = `Searching for: "${query}"...`;
  searchProducts(query).then(products => {
    if (products.length === 0) {
      heading.textContent = `No results for "${query}"`;
      listElement.innerHTML = '<p>Try a different search term.</p>';
    } else {
      heading.textContent = `Search Results: "${query}" (${products.length})`;
      renderListWithTemplate(productCardTemplate, listElement, products);
    }
  });
} else {
  heading.textContent = 'Enter a search term to find products';
}
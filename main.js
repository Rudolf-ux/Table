import { products } from './products.js';

const productCategories = ['Электроника', 'Компьютеры', 'Аксессуары'];
const tableColumns = ['id', 'name', 'category', 'price'];

function populateElement(item, parent, element, data) {
  item.forEach(itemKey => {
    const newElement = document.createElement(element);
    newElement.textContent = data ? data[itemKey] : itemKey;
    parent.appendChild(newElement);
  });
}

const container = document.querySelector('main');

const selector = document.createElement('select');
selector.setAttribute('name', 'categoryFilter');
selector.setAttribute('id', 'categoryFilter');

productCategories.forEach(categoryName => {
  const categoryOption = document.createElement('option');
  categoryOption.textContent = categoryName;
  categoryOption.value = categoryName;
  selector.appendChild(categoryOption);
});

container.appendChild(selector);

function renderProductTable() {
  const existingTable = container.querySelector('table');
  if (existingTable) {
    existingTable.remove();
  }

  const productTable = document.createElement('table');
  container.appendChild(productTable);

  const headerRow = document.createElement('tr');
  populateElement(tableColumns, headerRow, 'th');
  headerRow.style.backgroundColor = 'white';
  productTable.appendChild(headerRow);

  products.forEach(currentProduct => {
    const selectedCategory = selector.value;
    if (currentProduct.category === selectedCategory || selectedCategory === '') {
      const productRow = document.createElement('tr');
      populateElement(tableColumns, productRow, 'td', currentProduct);
      productTable.appendChild(productRow);
    }
  });
}

selector.addEventListener('change', renderProductTable);
renderProductTable();

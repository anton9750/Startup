import { ProductModel } from '../models/ProductModel.js';
import { ProductGrid } from '../views/components/organisms/ProductGrid.js';

export class ShopController {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('cart')) || [];
    this.grid = new ProductGrid();
  }
  init() {
    this.renderProducts();
    this.updateCartCount();
  }
  renderProducts(filtered = null) {
    const products = filtered || ProductModel.getAll();
    this.grid.render(products, this.addToCart.bind(this), this.showProductModal.bind(this));
  }
  addToCart(id) {
    const product = ProductModel.getById(id);
    this.cart.push(product);
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.updateCartCount();
    this.showToast(`${product.name} tilføjet til kurven! 🛒`);
  }
  updateCartCount() {
    const el = document.getElementById('cart-count');
    if (el) el.textContent = this.cart.length;
  }
  showProductModal(product) {
    alert(`🛍️ ${product.name}\nPris: ${product.price} kr\n(Demo)`);
  }
  showToast(msg) {
    const toast = document.createElement('div');
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#10b981;color:white;padding:16px 24px;border-radius:9999px;box-shadow:0 10px 15px -3px rgb(0 0 0 / 0.3);z-index:9999';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }
}

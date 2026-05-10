export class ProductModel {
  static products = [
    { id: 1, name: "Wireless Headphones Pro", price: 1299, category: "Electronics", img: "https://picsum.photos/id/1015/600/600" },
    { id: 2, name: "Smart Watch Ultra", price: 2499, category: "Electronics", img: "https://picsum.photos/id/201/600/600" },
    { id: 3, name: "Mechanical Keyboard RGB", price: 899, category: "Electronics", img: "https://picsum.photos/id/29/600/600" },
    { id: 4, name: "Minimal Leather Wallet", price: 399, category: "Accessories", img: "https://picsum.photos/id/133/600/600" },
    { id: 5, name: "Premium Sunglasses", price: 599, category: "Accessories", img: "https://picsum.photos/id/160/600/600" },
    { id: 6, name: "Oversize Hoodie", price: 449, category: "Apparel", img: "https://picsum.photos/id/1005/600/600" },
    { id: 7, name: "Denim Jacket", price: 799, category: "Apparel", img: "https://picsum.photos/id/1009/600/600" }
  ];

  static getAll() { return [...this.products]; }
  static getById(id) { return this.products.find(p => p.id === id); }
  static search(term) {
    return this.products.filter(p => p.name.toLowerCase().includes(term.toLowerCase()));
  }
}

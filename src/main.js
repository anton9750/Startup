import { Navbar } from './views/components/molecules/Navbar.js';
import { ShopController } from './controllers/ShopController.js';
import { ProductModel } from './models/ProductModel.js';

document.addEventListener('DOMContentLoaded', () => {

  // ROOT
  const root = document.getElementById('root');

  if (!root) {
    console.error('❌ Root element not found');
    return;
  }

  /*
    =========================
    NAVBAR
    =========================
  */

  const navbar = new Navbar();

  root.appendChild(navbar.element);

  /*
    =========================
    HERO SECTION
    =========================
  */

  const hero = document.createElement('header');

  hero.className =
    'min-h-screen bg-cover bg-center relative flex items-center';

  hero.style.backgroundImage =
    "url('https://picsum.photos/id/1015/2000/1200')";

  hero.innerHTML = `
    <div class="absolute inset-0 bg-gradient-to-b from-black/40 to-zinc-950"></div>

    <div class="relative max-w-7xl mx-auto px-6 text-center">

      <h1 class="text-6xl md:text-7xl font-black tracking-tighter mb-6">
        PREMIUM<br>
        PRODUKTER.<br>
        <span class="text-emerald-400">
          DIN STIL.
        </span>
      </h1>

      <p class="text-xl text-zinc-300 mb-10">
        Opdag vores udvalg af høj-kvalitets produkter.
      </p>

      <button
        onclick="window.navigateToShop()"
        class="px-10 py-5 bg-white text-black font-semibold rounded-3xl text-lg hover:bg-emerald-400 transition"
      >
        GÅ TIL BUTIK →
      </button>

    </div>
  `;

  root.appendChild(hero);

  /*
    =========================
    SHOP SECTION
    =========================
  */

  const shop = document.createElement('section');

  shop.id = 'shop';

  shop.className = 'py-20 bg-zinc-900';

  shop.innerHTML = `
    <div class="max-w-7xl mx-auto px-6">

      <h2 class="text-5xl font-bold mb-10">
        Butik
      </h2>

      <input
        id="search-input"
        type="text"
        placeholder="Søg produkter..."
        class="bg-zinc-800 border border-zinc-700 rounded-3xl px-6 py-4 w-full max-w-lg mb-12 text-lg"
      >

      <div
        id="products-grid"
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
      ></div>

    </div>
  `;

  root.appendChild(shop);

  /*
    =========================
    SHOP CONTROLLER
    =========================
  */

  window.shopController = new ShopController();

  window.shopController.init();

  /*
    =========================
    GLOBAL FUNCTIONS
    =========================
  */

  window.navigateToHome = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  window.navigateToShop = () => {
    document
      .getElementById('shop')
      .scrollIntoView({
        behavior: 'smooth'
      });
  };

  window.toggleCart = () => {
    alert('🛒 Fuld kurv kommer snart!');
  };

  window.toggleSearch = () => {
    document
      .getElementById('search-input')
      .focus();
  };

  /*
    =========================
    SEARCH
    =========================
  */

  const searchInput = document.getElementById('search-input');

  searchInput.addEventListener('input', (e) => {

    const value = e.target.value;

    const filteredProducts =
      ProductModel.search(value);

    window.shopController.renderProducts(
      filteredProducts
    );
  });

  /*
    =========================
    READY
    =========================
  */

  console.log(
    '%c✅ Atomic Design + MVC Webshop is now ready!',
    'color:#10b981; font-size:18px; font-weight:bold'
  );

});
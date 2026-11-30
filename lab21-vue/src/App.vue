<script>
import ProductList from "./components/ProductList.vue";
import ShoppingCart from "./components/ShoppingCart.vue";
import { products } from "./data/products";
import cartIcon from "./assets/icons/cart.svg";

export default {
  name: "App",
  components: { ProductList, ShoppingCart },
  data() {
    return {
      products: products.map((product) => ({ ...product })),
      cartItems: [],
      lastAdded: "",
      cartIcon,
    };
  },
  computed: {
    cartCount() {
      return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    },
  },
  methods: {
    addToCart(item) {
      const product = this.products.find((entry) => entry.id === item.id);
      if (
        !product ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99
      )
        return;
      const existing = this.cartItems.find((entry) => entry.id === product.id);
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        this.cartItems.push({ ...product, quantity: item.quantity });
      }
      this.lastAdded = `${product.name}: ${item.quantity} added. Items in cart: ${this.cartCount}.`;
    },
    removeFromCart(id) {
      this.cartItems = this.cartItems.filter((item) => item.id !== id);
      this.lastAdded = "";
    },
    clearCart() {
      this.cartItems = [];
      this.lastAdded = "";
    },
  },
};
</script>

<template>
  <div class="page">
    <header class="header">
      <a class="brand" href="#">PixelMarket</a>
      <nav aria-label="Main navigation">
        <a href="#products">Products</a>
        <a href="#about">About</a>
      </nav>
      <a
        class="cart-link"
        href="#cart"
        :aria-label="`Shopping cart: ${cartCount} items`"
      >
        <img :src="cartIcon" width="31" height="31" alt="" />
        <span v-if="cartCount > 0" class="badge">{{ cartCount }}</span>
      </a>
    </header>
    <main>
      <section class="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">Digital products for modern creators</h1>
        <p>
          Discover high-quality digital products for designers,<br
            class="desktop-break"
          />
          creators, and modern teams.
        </p>
        <a class="button" href="#products">Explore Products</a>
      </section>
      <ProductList :products="products" @add-to-cart="addToCart" />
      <p class="notice" role="status" aria-live="polite">{{ lastAdded }}</p>
      <ShoppingCart
        :items="cartItems"
        @remove="removeFromCart"
        @clear="clearCart"
      />
      <section id="about" class="about" aria-labelledby="about-title">
        <h2 id="about-title">
          Everything you need to create better digital products.
        </h2>
        <p>
          Explore curated digital products made for modern creators and teams.
        </p>
        <a class="button small" href="#products">Browse Products</a>
      </section>
    </main>
  </div>
</template>

<style scoped>
.page {
  max-width: 946px;
  margin: 0 auto;
  padding-bottom: 40px;
}
.header {
  display: flex;
  align-items: center;
  gap: 32px;
  background: #fff;
  border: 1px solid #dfe3e9;
  border-radius: 12px;
  min-height: 72px;
  padding: 14px 20px;
}
.brand {
  font-size: 28px;
  font-weight: 750;
  color: #101827;
  text-decoration: none;
  letter-spacing: -0.7px;
}
nav {
  display: flex;
  gap: 30px;
}
nav a {
  color: #667085;
  text-decoration: none;
  font-size: 18px;
}
nav a:hover {
  color: #6c5ce7;
}
.cart-link {
  position: relative;
  margin-left: auto;
  display: flex;
}
.badge {
  position: absolute;
  right: -9px;
  top: -9px;
  min-width: 21px;
  height: 21px;
  padding: 2px 5px;
  border-radius: 14px;
  background: #6c5ce7;
  color: white;
  text-align: center;
  font-size: 12px;
  font-weight: 700;
}
.hero {
  padding: 37px 0 36px;
}
h1 {
  font-size: 36px;
  line-height: 1.2;
  letter-spacing: -1.1px;
  margin: 0 0 6px;
}
p {
  font-size: 14px;
  line-height: 1.5;
  color: #718096;
  margin: 0 0 22px;
}
.button {
  display: inline-block;
  padding: 12px 19px;
  background: #6c5ce7;
  color: white;
  font-weight: 600;
  font-size: 13px;
  border-radius: 7px;
  text-decoration: none;
}
.button:hover {
  background: #5848ce;
}
.small {
  padding: 8px 14px;
  font-size: 12px;
}
.about {
  padding-top: 34px;
}
.about h2 {
  font-size: 23px;
  letter-spacing: -0.5px;
  margin: 0 0 5px;
}
.about p {
  margin-bottom: 16px;
}
.notice {
  color: #5141a4;
  margin: 16px 0 -14px;
  min-height: 0;
  font-size: 13px;
}
.notice:empty {
  margin: 0;
}
@media (max-width: 990px) {
  .page {
    padding: 0 24px 32px;
  }
}
@media (max-width: 560px) {
  .page {
    padding: 0 16px 28px;
  }
  .header {
    gap: 18px;
    padding: 14px;
  }
  .brand {
    font-size: 23px;
  }
  nav {
    gap: 12px;
  }
  nav a {
    font-size: 14px;
  }
  .hero {
    padding: 30px 0;
  }
  h1 {
    font-size: 30px;
  }
  .about h2 {
    font-size: 22px;
  }
  .desktop-break {
    display: none;
  }
}
</style>

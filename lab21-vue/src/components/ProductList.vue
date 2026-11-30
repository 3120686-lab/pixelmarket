<script>
import ProductCard from "./ProductCard.vue";

export default {
  name: "ProductList",
  components: { ProductCard },
  props: { products: { type: Array, required: true } },
  emits: {
    "add-to-cart": (item) => Number.isInteger(item.id) && item.quantity > 0,
  },
  data() {
    return { searchQuery: "" };
  },
  computed: {
    filteredProducts() {
      const query = this.searchQuery.trim().toLowerCase();
      return this.products.filter((product) =>
        `${product.name} ${product.category}`.toLowerCase().includes(query),
      );
    },
  },
  methods: {
    forwardAddToCart(item) {
      this.$emit("add-to-cart", item);
    },
  },
};
</script>

<template>
  <section id="products" aria-labelledby="products-title">
    <div class="heading">
      <h2 id="products-title">Popular Products</h2>
      <label class="search">
        <span class="visually-hidden">Search products</span>
        <input
          v-model.trim="searchQuery"
          type="search"
          placeholder="Search products…"
        />
      </label>
    </div>
    <div v-if="filteredProducts.length > 0" class="grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        @add-to-cart="forwardAddToCart"
      />
    </div>
    <p v-else class="no-results" role="status">
      No products found. Try another search.
    </p>
  </section>
</template>

<style scoped>
h2 {
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.6px;
  margin: 0;
}
.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}
.search input {
  font: inherit;
  font-size: 13px;
  border: 1px solid #dfe3e9;
  border-radius: 8px;
  padding: 10px 12px;
  width: 220px;
  background: white;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 30px;
}
section {
  scroll-margin-top: 24px;
}
.no-results {
  padding: 32px;
  border-radius: 12px;
  background: #fff;
  color: #667085;
  text-align: center;
}
@media (max-width: 800px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
}
@media (max-width: 560px) {
  .grid {
    grid-template-columns: 1fr;
  }
  .heading {
    align-items: stretch;
    flex-direction: column;
  }
  .search input {
    width: 100%;
  }
}
</style>

<script>
import starIcon from "../assets/icons/star.svg";

export default {
  name: "ProductCard",
  props: {
    product: {
      type: Object,
      required: true,
      validator: (value) =>
        Number.isInteger(value.id) &&
        typeof value.name === "string" &&
        typeof value.price === "number" &&
        typeof value.imageUrl === "string" &&
        typeof value.rating === "number",
    },
  },
  emits: {
    "add-to-cart": (item) =>
      Number.isInteger(item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1 &&
      item.quantity <= 99,
  },
  data() {
    return { quantity: 1, starIcon };
  },
  methods: {
    changeQuantity(delta) {
      const current = Number.isFinite(this.quantity) ? this.quantity : 1;
      this.quantity = Math.min(99, Math.max(1, Math.round(current) + delta));
    },
    addToCart() {
      if (
        !Number.isInteger(this.quantity) ||
        this.quantity < 1 ||
        this.quantity > 99
      )
        return;
      this.$emit("add-to-cart", { ...this.product, quantity: this.quantity });
    },
  },
};
</script>

<template>
  <article class="card">
    <img
      class="product-image"
      :src="product.imageUrl"
      :alt="product.name"
      width="273"
      height="170"
    />
    <h3>{{ product.name }}</h3>
    <form @submit.prevent="addToCart">
      <div class="details">
        <div>
          <p class="category">{{ product.category }}</p>
          <div
            class="rating"
            role="img"
            :aria-label="`Rating: ${product.rating} out of 5`"
          >
            <img
              v-for="star in 5"
              :key="star"
              :src="starIcon"
              alt=""
              width="13"
              height="13"
              :class="{ empty: star > product.rating }"
            />
          </div>
          <strong>${{ product.price.toFixed(0) }}</strong>
        </div>
        <button class="add" type="submit">Add to Cart</button>
      </div>
      <div
        class="quantity"
        role="group"
        :aria-label="`Quantity for ${product.name}`"
      >
        <button
          type="button"
          aria-label="Decrease quantity"
          :disabled="quantity <= 1"
          @click="changeQuantity(-1)"
        >
          −
        </button>
        <input
          v-model.number="quantity"
          type="number"
          min="1"
          max="99"
          step="1"
          required
          :aria-label="`Quantity for ${product.name}`"
        />
        <button
          type="button"
          aria-label="Increase quantity"
          :disabled="quantity >= 99"
          @click="changeQuantity(1)"
        >
          +
        </button>
      </div>
    </form>
  </article>
</template>

<style scoped>
.card {
  padding: 11px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 2px #1018280d;
  height: 100%;
}
.product-image {
  display: block;
  object-fit: cover;
  width: 100%;
  height: auto;
  aspect-ratio: 273 / 170;
  border-radius: 8px;
}
h3 {
  font-size: 15px;
  font-weight: 600;
  margin: 16px 0 10px;
}
.details {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.category {
  font-size: 12px;
  color: #718096;
  margin: 0 0 5px;
}
.rating {
  display: flex;
  gap: 1px;
  margin-bottom: 6px;
}
.empty {
  opacity: 0.2;
}
strong {
  font-size: 16px;
}
.add {
  border: 0;
  border-radius: 8px;
  padding: 8px 13px;
  background: #6c5ce7;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
.add:hover {
  background: #5848ce;
}
.quantity {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 108px;
  margin: 16px auto 4px;
  border: 1px solid #dfe3e9;
  border-radius: 7px;
  height: 35px;
}
.quantity button {
  border: 0;
  background: transparent;
  width: 31px;
  height: 32px;
  cursor: pointer;
  color: #101827;
}
.quantity button:disabled {
  color: #c5cbd3;
  cursor: default;
}
.quantity input {
  font: inherit;
  font-size: 13px;
  width: 44px;
  padding: 4px 0;
  text-align: center;
  border: 0;
  background: transparent;
  appearance: textfield;
}
.quantity input::-webkit-inner-spin-button,
.quantity input::-webkit-outer-spin-button {
  appearance: none;
  margin: 0;
}
</style>

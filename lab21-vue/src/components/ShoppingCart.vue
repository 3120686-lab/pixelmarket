<script>
export default {
  name: "ShoppingCart",
  props: { items: { type: Array, required: true } },
  emits: { remove: (id) => Number.isInteger(id), clear: null },
  data() {
    return { isExpanded: true };
  },
  computed: {
    total() {
      return this.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
    },
    totalQuantity() {
      return this.items.reduce((sum, item) => sum + item.quantity, 0);
    },
  },
  methods: {
    removeItem(id) {
      this.$emit("remove", id);
    },
    clearCart() {
      this.$emit("clear");
    },
    toggleExpanded() {
      this.isExpanded = !this.isExpanded;
    },
  },
};
</script>

<template>
  <section id="cart" class="cart" aria-labelledby="cart-title">
    <div class="heading">
      <h2 id="cart-title">
        Shopping Cart <span>({{ totalQuantity }})</span>
      </h2>
      <button
        class="toggle"
        type="button"
        :aria-expanded="isExpanded"
        aria-controls="cart-body"
        @click="toggleExpanded"
      >
        {{ isExpanded ? "Hide cart" : "Show cart" }}
      </button>
    </div>
    <div v-if="isExpanded" id="cart-body">
      <p v-if="items.length === 0" class="empty" role="status">
        Your cart is empty. Add a product to get started.
      </p>
      <div v-else>
        <ul class="items">
          <li v-for="item in items" :key="item.id" class="cart-item">
            <img :src="item.imageUrl" :alt="item.name" width="80" height="50" />
            <div class="item-info">
              <h3>{{ item.name }}</h3>
              <p>{{ item.quantity }} × ${{ item.price.toFixed(2) }}</p>
            </div>
            <strong class="subtotal"
              >${{ (item.price * item.quantity).toFixed(2) }}</strong
            >
            <button
              class="remove"
              type="button"
              :aria-label="`Remove ${item.name}`"
              @click="removeItem(item.id)"
            >
              Remove
            </button>
          </li>
        </ul>
        <div class="summary">
          <button class="clear" type="button" @click="clearCart">
            Clear cart
          </button>
          <p>
            Total <strong class="total">${{ total.toFixed(2) }}</strong>
          </p>
        </div>
        <p class="note">Demo cart. Checkout is not available.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cart {
  margin-top: 34px;
  padding: 22px;
  background: white;
  border: 1px solid #e5e7ed;
  border-radius: 12px;
  scroll-margin-top: 20px;
}
.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
h2 {
  font-size: 23px;
  letter-spacing: -0.5px;
  margin: 0;
}
h2 span {
  color: #6c5ce7;
}
button {
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}
.toggle {
  color: #6c5ce7;
  background: none;
  border: 0;
  padding: 6px 0;
}
.empty {
  color: #718096;
  margin: 18px 0 0;
  font-size: 14px;
}
.items {
  list-style: none;
  padding: 0;
  margin: 10px 0 0;
}
.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #eef0f4;
}
.cart-item img {
  object-fit: cover;
  border-radius: 6px;
  flex-shrink: 0;
}
.item-info {
  flex: 1;
  min-width: 0;
}
h3 {
  font-size: 14px;
  margin: 0 0 5px;
}
.item-info p {
  color: #718096;
  font-size: 13px;
  margin: 0;
}
.subtotal {
  font-size: 15px;
  white-space: nowrap;
}
.remove,
.clear {
  border: 1px solid #dfe3e9;
  border-radius: 6px;
  padding: 7px 10px;
  background: white;
  color: #5141a4;
}
.remove:hover,
.clear:hover {
  background: #f4f1ff;
}
.summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 18px;
}
.summary p {
  margin: 0;
  font-size: 15px;
}
.total {
  font-size: 22px;
  margin-left: 12px;
}
.note {
  margin: 14px 0 0;
  color: #718096;
  font-size: 12px;
}
@media (max-width: 560px) {
  .cart {
    padding: 16px;
  }
  h2 {
    font-size: 20px;
  }
  .cart-item {
    gap: 10px;
    flex-wrap: wrap;
  }
  .cart-item img {
    width: 64px;
    height: 40px;
  }
  .remove {
    margin-left: auto;
  }
}
</style>

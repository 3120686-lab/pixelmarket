import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  removeItem,
  selectCartItems,
  selectTotalPrice,
} from "../../store/cartSlice";
import Button from "../Button/Button";
import styles from "./ShoppingCart.module.css";

function ShoppingCart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectTotalPrice);
  const dispatch = useDispatch();
  return (
    <section id="cart" className={styles.cart} aria-labelledby="cart-title">
      <h2 id="cart-title">Shopping Cart</h2>
      {items.length === 0 ? (
        <p className={styles.empty}>
          Your cart is empty. Add a product to get started.
        </p>
      ) : (
        <>
          <ul className={styles.items}>
            {items.map((item) => (
              <li key={item.id} className={styles.item} data-testid="cart-row">
                <img src={item.image} alt={item.title} width="80" height="50" />
                <div className={styles.info}>
                  <h3>{item.title}</h3>
                  <p>
                    {item.quantity} × ${item.price.toFixed(2)}
                  </p>
                </div>
                <strong>${(item.quantity * item.price).toFixed(2)}</strong>
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={`Remove ${item.title}`}
                  onClick={() => dispatch(removeItem(item.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className={styles.summary}>
            <Button
              variant="secondary"
              size="small"
              onClick={() => dispatch(clearCart())}
            >
              Clear cart
            </Button>
            <p>
              Total{" "}
              <strong data-testid="cart-total">${total.toFixed(2)}</strong>
            </p>
          </div>
          <p className={styles.note}>Demo cart. Checkout is not available.</p>
        </>
      )}
    </section>
  );
}
export default ShoppingCart;

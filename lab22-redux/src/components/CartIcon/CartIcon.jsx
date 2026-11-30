import { useSelector } from "react-redux";
import { selectTotalQuantity } from "../../store/cartSlice";
import cartIcon from "../../assets/icons/cart.svg";
import styles from "./CartIcon.module.css";

function CartIcon() {
  const count = useSelector(selectTotalQuantity);
  return (
    <a
      href="#cart"
      className={styles.icon}
      aria-label={`Shopping cart: ${count} items`}
    >
      <img src={cartIcon} alt="" width="32" height="32" />
      {count > 0 && (
        <span className={styles.badge} data-testid="cart-count">
          {count}
        </span>
      )}
      <span className={styles.srOnly} aria-live="polite">
        {count} items in cart
      </span>
    </a>
  );
}
export default CartIcon;

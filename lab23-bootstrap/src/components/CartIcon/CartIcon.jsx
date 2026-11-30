import { useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import { selectTotalQuantity } from "../../store/cartSlice";
import cartIcon from "../../assets/icons/cart.svg";

function CartIcon() {
  const count = useSelector(selectTotalQuantity);
  return (
    <Button
      as="a"
      href="#cart"
      variant="light"
      className="position-relative p-2"
      aria-label={`Shopping cart: ${count} items`}
    >
      <img src={cartIcon} alt="" width="30" height="30" />
      {count > 0 && (
        <Badge
          pill
          bg="primary"
          className="position-absolute top-0 start-100 translate-middle"
          data-testid="cart-count"
        >
          {count}
        </Badge>
      )}
      <span className="visually-hidden" aria-live="polite">
        {count} items in cart
      </span>
    </Button>
  );
}
export default CartIcon;

import { useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import { selectTotalQuantity } from "../../store/cartSlice";
import Link from "next/link";

function CartIcon() {
  const count = useSelector(selectTotalQuantity);
  return (
    <Button
      as={Link}
      href="/products#cart"
      variant="light"
      className="position-relative p-2"
      aria-label={`Shopping cart: ${count} items`}
    >
      <img src="/icons/cart.svg" alt="" width="30" height="30" />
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

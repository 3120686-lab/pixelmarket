import { useDispatch, useSelector } from "react-redux";
import AccessibleDialog from "../AccessibleDialog";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import {
  clearCart,
  removeItem,
  selectCartItems,
  selectTotalPrice,
} from "../../store/cartSlice";

function ShoppingCart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectTotalPrice);
  const dispatch = useDispatch();
  return (
    <Card
      as="section"
      id="cart"
      className="border-0 shadow-sm"
      aria-labelledby="cart-title"
    >
      <Card.Body className="p-3 p-md-4">
        <Card.Title as="h2" id="cart-title" tabIndex={-1} className="h4 mb-3">
          Shopping Cart
        </Card.Title>
        {items.length === 0 ? (
          <Card.Text className="text-body-secondary mb-0">
            Your cart is empty. Add a product to get started.
          </Card.Text>
        ) : (
          <>
            <ListGroup as="ul" variant="flush">
              {items.map((item) => (
                <ListGroup.Item as="li"
                  key={item.id}
                  className="px-0 py-3 d-flex align-items-center flex-wrap gap-3"
                  data-testid="cart-row"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    width="80"
                    height="50"
                    className="rounded object-fit-cover"
                  />
                  <div className="flex-grow-1">
                    <h3 className="h6 mb-1">{item.title}</h3>
                    <p className="small text-body-secondary mb-0">
                      {item.quantity} × ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <strong>${(item.quantity * item.price).toFixed(2)}</strong>
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Remove
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
            <div className="d-flex align-items-center justify-content-between gap-3 mt-3">
              <AccessibleDialog label="Clear cart" title="Clear shopping cart?"
                description="This removes every item from the cart."
                onConfirm={() => dispatch(clearCart())} />
              <p className="mb-0">
                Total{" "}
                <strong className="fs-4 ms-2" data-testid="cart-total">
                  ${total.toFixed(2)}
                </strong>
              </p>
            </div>
            <p className="small text-body-secondary mb-0 mt-3">
              Demo cart. Checkout is not available.
            </p>
          </>
        )}
      </Card.Body>
    </Card>
  );
}
export default ShoppingCart;

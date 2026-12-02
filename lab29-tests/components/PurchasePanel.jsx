import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
import QuantitySelector from "./QuantitySelector/QuantitySelector";
import { addItem, selectIsInCart } from "../store/cartSlice";
export default function PurchasePanel({ product }) {
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const isAdded = useSelector((state) => selectIsInCart(state, product.id));
  return (
    <div className="d-flex flex-wrap gap-3 align-items-center">
      <QuantitySelector
        value={quantity}
        onChange={setQuantity}
        disabled={isAdded || product.stock === 0}
      />
      <Button
        disabled={isAdded || product.stock === 0}
        onClick={() => dispatch(addItem({ ...product, quantity }))}
      >
        {product.stock === 0
          ? "Out of stock"
          : isAdded
            ? "In Cart ✓"
            : "Add to Cart"}
      </Button>
    </div>
  );
}

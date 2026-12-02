import { useState } from "react";
import Link from "next/link";
import Badge from "react-bootstrap/Badge";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { addItem, selectIsInCart } from "../../store/cartSlice";
import QuantitySelector from "../QuantitySelector/QuantitySelector";
import StarRating from "../StarRating/StarRating";

function ProductCard({ id, image, title, category, rating, price, stock }) {
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const isAdded = useSelector((state) => selectIsInCart(state, id));
  const handleAddToCart = () => {
    if (!isAdded && stock > 0)
      dispatch(
        addItem({ id, image, title, category, rating, price, quantity }),
      );
  };
  return (
    <Card
      as="article"
      className="h-100 border-0 shadow-sm p-2"
      data-testid="product-card"
    >
      <Card.Img
        variant="top"
        src={image}
        alt={title}
        className="product-image rounded"
      />
      <Card.Body className="px-1 pb-2 d-flex flex-column">
        <Card.Title as="h3" className="h6 mb-3">
          <Link
            href={`/products/${id}`}
            className="text-reset text-decoration-none"
          >
            {title}
          </Link>
        </Card.Title>
        <div className="d-flex align-items-start justify-content-between gap-2">
          <div className="d-flex flex-column gap-1">
            <Card.Text className="text-body-secondary small mb-0">
              {category}
            </Card.Text>
            <StarRating rating={rating} />
            <strong>${price}</strong>
          </div>
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={isAdded || stock === 0}
          >
            {stock === 0
              ? "Out of stock"
              : isAdded
                ? "In Cart ✓"
                : "Add to Cart"}
          </Button>
        </div>
        <p className="small mt-3 mb-2">
          <Badge bg={stock > 0 ? "success" : "secondary"}>
            {stock > 0 ? `${stock} available` : "Unavailable"}
          </Badge>
        </p>
        <Button
          as={Link}
          href={`/products/${id}`}
          variant="outline-primary"
          size="sm"
        >
          View product
        </Button>
        <div className="mt-3 mx-auto">
          <QuantitySelector
            value={quantity}
            onChange={setQuantity}
            disabled={isAdded || stock === 0}
          />
        </div>
      </Card.Body>
    </Card>
  );
}
ProductCard.propTypes = {
  id: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  price: PropTypes.number.isRequired,
  stock: PropTypes.number.isRequired,
};
export default ProductCard;

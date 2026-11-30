import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import { addItem, selectIsInCart } from "../../store/cartSlice";
import Button from "../Button/Button";
import QuantitySelector from "../QuantitySelector/QuantitySelector";
import StarRating from "../StarRating/StarRating";
import styles from "./ProductCard.module.css";

function ProductCard({ id, image, title, category, rating, price }) {
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const isAdded = useSelector((state) => selectIsInCart(state, id));

  const handleAddToCart = () => {
    if (!isAdded)
      dispatch(
        addItem({ id, image, title, category, rating, price, quantity }),
      );
  };

  return (
    <article className={styles.card} data-testid="product-card">
      <img src={image} alt={title} className={styles.image} />
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.row}>
          <div className={styles.info}>
            <span className={styles.category}>{category}</span>
            <StarRating rating={rating} />
            <span className={styles.price}>${price}</span>
          </div>
          <Button size="small" onClick={handleAddToCart} disabled={isAdded}>
            {isAdded ? "In Cart ✓" : "Add to Cart"}
          </Button>
        </div>
      </div>
      <div className={styles.footer}>
        <QuantitySelector
          value={quantity}
          onChange={setQuantity}
          disabled={isAdded}
        />
      </div>
    </article>
  );
}
ProductCard.propTypes = {
  id: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  price: PropTypes.number.isRequired,
};
export default ProductCard;

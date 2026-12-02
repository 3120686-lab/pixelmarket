import PropTypes from "prop-types";

import styles from "./StarRating.module.css";

/**
 * Рейтинг товара: выводит нужное количество SVG-звёздочек.
 */
function StarRating({ rating }) {
  const stars = Array.from({ length: rating });

  return (
    <div className={styles.rating} role="img" aria-label={`Rating: ${rating} out of 5`}>
      {stars.map((_, index) => (
        <img key={index} src="/icons/star.svg" alt="" className={styles.star} />
      ))}
    </div>
  );
}

StarRating.propTypes = {
  rating: PropTypes.number.isRequired,
};

export default StarRating;

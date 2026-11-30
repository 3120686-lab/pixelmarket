import PropTypes from "prop-types";
import styles from "./QuantitySelector.module.css";

function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
}) {
  return (
    <div className={styles.selector} role="group" aria-label="Product quantity">
      <button
        type="button"
        className={styles.control}
        disabled={disabled || value <= min}
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span className={styles.value} data-testid="quantity">
        {value}
      </span>
      <button
        type="button"
        className={styles.control}
        disabled={disabled || value >= max}
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
QuantitySelector.propTypes = {
  value: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  disabled: PropTypes.bool,
};
export default QuantitySelector;

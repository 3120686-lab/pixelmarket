import PropTypes from "prop-types";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
}) {
  return (
    <InputGroup
      size="sm"
      className="quantity-selector"
      role="group"
      aria-label="Product quantity"
    >
      <Button
        variant="outline-secondary"
        disabled={disabled || value <= min}
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
      >
        −
      </Button>
      <Form.Control
        type="text"
        value={value}
        readOnly
        disabled={disabled}
        className="text-center"
        aria-label="Selected quantity"
        data-testid="quantity"
      />
      <Button
        variant="outline-secondary"
        disabled={disabled || value >= max}
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        +
      </Button>
    </InputGroup>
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

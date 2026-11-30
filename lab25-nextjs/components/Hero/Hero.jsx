import PropTypes from "prop-types";
import Button from "react-bootstrap/Button";

function Hero({
  title,
  description,
  buttonText,
  onButtonClick,
  size = "large",
}) {
  const Heading = size === "large" ? "h1" : "h2";
  return (
    <section className="d-flex flex-column align-items-start">
      <Heading
        className={
          size === "large" ? "display-6 fw-bold mb-2" : "h4 fw-bold mb-2"
        }
      >
        {title}
      </Heading>
      <p className="text-body-secondary mb-4">{description}</p>
      <Button
        size={size === "small" ? "sm" : undefined}
        onClick={onButtonClick}
      >
        {buttonText}
      </Button>
    </section>
  );
}
Hero.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
  onButtonClick: PropTypes.func.isRequired,
  size: PropTypes.oneOf(["large", "small"]),
};
export default Hero;

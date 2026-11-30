import PropTypes from "prop-types";
import CartIcon from "../CartIcon/CartIcon";
import styles from "./Header.module.css";

function Header({ links }) {
  return (
    <header className={styles.header}>
      <a href="#" className={styles.logo}>
        PixelMarket
      </a>
      <nav className={styles.nav} aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link}
            href={link === "Products" ? "#products" : "#cart"}
            className={styles.link}
          >
            {link}
          </a>
        ))}
      </nav>
      <div className={styles.actions}>
        <CartIcon />
      </div>
    </header>
  );
}
Header.propTypes = { links: PropTypes.arrayOf(PropTypes.string).isRequired };
export default Header;

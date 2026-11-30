import PropTypes from "prop-types";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import CartIcon from "../CartIcon/CartIcon";

function Header({ links }) {
  return (
    <Navbar
      expand="md"
      className="bg-white border rounded-3 px-3 py-2 gap-3"
      aria-label="Main navigation"
    >
      <Navbar.Brand href="#" className="fw-bold fs-3 me-auto me-md-3">
        PixelMarket
      </Navbar.Brand>
      <div className="d-flex align-items-center gap-3 order-md-last">
        <CartIcon />
        <Navbar.Toggle aria-controls="main-navbar" />
      </div>
      <Navbar.Collapse id="main-navbar">
        <Nav className="gap-md-3">
          {links.map((link) => (
            <Nav.Link
              key={link}
              href={link === "Products" ? "#products" : "#cart"}
            >
              {link}
            </Nav.Link>
          ))}
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}
Header.propTypes = { links: PropTypes.arrayOf(PropTypes.string).isRequired };
export default Header;

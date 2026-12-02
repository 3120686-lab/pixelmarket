import Link from "next/link";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import CartIcon from "../CartIcon/CartIcon";
export default function Header() {
  return (
    <Navbar aria-label="Main navigation" expand="md" className="bg-white border rounded-3 px-3 py-2 gap-3">
      <Navbar.Brand
        as={Link}
        href="/products"
        className="fw-bold fs-3 me-auto me-md-3"
      >
        PixelMarket
      </Navbar.Brand>
      <div className="d-flex align-items-center gap-3 order-md-last">
        <CartIcon />
        <Navbar.Toggle aria-controls="main-navbar" />
      </div>
      <Navbar.Collapse id="main-navbar">
        <Nav className="gap-md-3">
          <Nav.Link as={Link} href="/products">
            Products
          </Nav.Link>
          <Nav.Link as={Link} href="/products#cart">
            Shopping Cart
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

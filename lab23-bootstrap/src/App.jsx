import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import ProductCard from "./components/ProductCard/ProductCard";
import landingPageImage from "./assets/images/landing-page.svg";
import socialMediaKitImage from "./assets/images/social-media-kit.svg";
import designImage from "./assets/images/design.svg";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import ShoppingCart from "./components/ShoppingCart/ShoppingCart";

const NAV_LINKS = ["Products", "Shopping Cart"];

const PRODUCTS = [
  {
    id: 1,
    image: landingPageImage,
    title: "Landing Page Template",
    category: "Templates",
    rating: 5,
    price: 18,
  },
  {
    id: 2,
    image: socialMediaKitImage,
    title: "Social Media Kit",
    category: "Marketing",
    rating: 4,
    price: 16,
  },
  {
    id: 3,
    image: designImage,
    title: "Design",
    category: "UI Design",
    rating: 4,
    price: 16,
  },
];

function App() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Container className="py-4">
      <Header links={NAV_LINKS} />

      <main className="d-flex flex-column gap-5 mt-5">
        <Hero
          title="Digital products for modern creators"
          description="Discover high-quality digital products for designers, creators, and modern teams."
          buttonText="Explore Products"
          onButtonClick={scrollToProducts}
        />

        <section id="products">
          <h2 className="h4 mb-4">Popular Products</h2>
          <Row className="g-4">
            {PRODUCTS.map((product) => (
              <Col key={product.id} xs={12} md={6} lg={4}>
                <ProductCard
                  id={product.id}
                  image={product.image}
                  title={product.title}
                  category={product.category}
                  rating={product.rating}
                  price={product.price}
                />
              </Col>
            ))}
          </Row>
        </section>

        <ShoppingCart />

        <Hero
          size="small"
          title="Everything you need to create better digital products."
          description="Explore curated digital products made for modern creators and teams."
          buttonText="Browse Products"
          onButtonClick={scrollToProducts}
        />
      </main>
    </Container>
  );
}

export default App;

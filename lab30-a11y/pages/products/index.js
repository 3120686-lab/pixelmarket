import Head from "next/head";
import { randomUUID } from "node:crypto";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Header from "../../components/Header/Header";
import ProductCard from "../../components/ProductCard/ProductCard";
import ShoppingCart from "../../components/ShoppingCart/ShoppingCart";
import { getProducts } from "../../lib/products";

export async function getServerSideProps({ res }) {
  const products = await getProducts();
  res.setHeader("Cache-Control", "private, no-store");
  return {
    props: {
      products,
      generatedAt: new Date().toISOString(),
      requestId: randomUUID(),
    },
  };
}
export default function ProductsPage({ products, generatedAt }) {
  return (
    <Container className="py-4" data-render-mode="ssr">
      <Head>
        <title>Digital products catalog | PixelMarket</title>
        <meta
          name="description"
          content="Browse PixelMarket digital products, current prices and availability."
        />
      </Head>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1} className="mt-5">
        <p className="text-primary fw-semibold small mb-2">
          DIGITAL GOODS / CATALOG
        </p>
        <h1 className="display-6 fw-bold">Find your next creative resource</h1>
        <p className="text-body-secondary">
          Ready-to-use templates and design assets for your next project.
        </p>
        <p className="small text-body-secondary mb-4">
          Prices and availability checked:{" "}
          <time dateTime={generatedAt} data-testid="request-time">
            {new Intl.DateTimeFormat("en-GB", {
              dateStyle: "medium",
              timeStyle: "medium",
              timeZone: "Europe/Minsk",
            }).format(new Date(generatedAt))}
          </time>
        </p>
        <Row className="g-4" id="products">
          {products.map((product) => (
            <Col key={product.id} xs={12} md={6} lg={4}>
              <ProductCard {...product} />
            </Col>
          ))}
        </Row>
        <div className="mt-5">
          <ShoppingCart />
        </div>
      </main>
    </Container>
  );
}

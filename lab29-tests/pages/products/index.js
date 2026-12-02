import { useEffect, useState } from 'react';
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
  const [catalog, setCatalog] = useState(products);
  useEffect(() => {
    const request = new AbortController();
    fetch('/api/products', { signal: request.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((result) => {
        if (!Array.isArray(result?.data)) return;
        // Match the SSR catalog by product name because MongoDB uses ObjectId.
        const prices = new Map(result.data
          .filter((entry) => typeof entry?.name === 'string' &&
            Number.isFinite(entry.price) && entry.price >= 0)
          .map(({ name, price }) => [name, price]));
        setCatalog(products.map((product) => ({
          ...product, price: prices.get(product.title) ?? product.price,
        })));
      })
      .catch(() => { /* Keep the server-rendered catalog if the API is offline. */ });
    return () => request.abort();
  }, [products]);
  return (
    <Container className="py-4" data-render-mode="ssr">
      <Head>
        <title>Digital products catalog | PixelMarket</title>
        <meta
          name="description"
          content="Browse PixelMarket digital products, current prices and availability."
        />
      </Head>
      <Header />
      <main className="mt-5">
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
          {catalog.map((product) => (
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

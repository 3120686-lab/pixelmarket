import Head from "next/head";
import Link from "next/link";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Badge from "react-bootstrap/Badge";
import Card from "react-bootstrap/Card";
import Header from "../../components/Header/Header";
import PurchasePanel from "../../components/PurchasePanel";
import { getProducts, getProduct } from "../../lib/products";

export async function getStaticPaths() {
  const products = await getProducts();
  return {
    paths: products.map((product) => ({ params: { id: String(product.id) } })),
    fallback: false,
  };
}
export async function getStaticProps({ params }) {
  const product = await getProduct(params.id);
  if (!product) return { notFound: true };
  return { props: { product, builtAt: new Date().toISOString() } };
}
export default function ProductPage({ product, builtAt }) {
  return (
    <Container className="py-4" data-render-mode="ssg">
      <Head>
        <title>{`${product.title} | PixelMarket`}</title>
        <meta name="description" content={product.description} />
      </Head>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1} className="mt-5">
        <Link href="/products" className="text-decoration-none">
          ← Back to catalog
        </Link>
        <Row className="g-4 mt-2 align-items-start">
          <Col md={7}>
            <Card className="border-0 shadow-sm p-3">
              <img
                className="img-fluid rounded"
                src={product.image}
                alt={product.title}
              />
            </Card>
          </Col>
          <Col md={5}>
            <p className="text-primary small fw-semibold mb-2">
              {product.category.toUpperCase()}
            </p>
            <h1 className="fw-bold display-6">{product.title}</h1>
            <p className="text-body-secondary mt-3">{product.description}</p>
            <p className="h2 my-4">${product.price.toFixed(2)}</p>
            <p>
              <Badge bg={product.stock > 0 ? "success" : "secondary"}>
                {product.stock > 0
                  ? `${product.stock} licenses available`
                  : "Currently unavailable"}
              </Badge>
            </p>
            <PurchasePanel product={product} />
            <hr className="my-4" />
            <dl className="small">
              <dt>Format</dt>
              <dd>{product.format}</dd>
              <dt>License</dt>
              <dd>{product.license}</dd>
            </dl>
            <p className="small text-body-secondary">
              Product information updated:{" "}
              <time dateTime={builtAt} data-testid="build-time">
                {builtAt}
              </time>
            </p>
          </Col>
        </Row>
      </main>
    </Container>
  );
}

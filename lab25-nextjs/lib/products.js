const products = [
  {
    id: 1,
    title: "Landing Page Template",
    category: "Templates",
    price: 18,
    image: "/images/landing-page.svg",
    rating: 5,
    stock: 12,
    description:
      "A responsive landing page template for a product launch, newsletter or creative studio. Includes editable sections and reusable page blocks.",
    format: "HTML / CSS / design source",
    license: "Personal and commercial projects",
  },
  {
    id: 2,
    title: "Social Media Kit",
    category: "Marketing",
    price: 16,
    image: "/images/social-media-kit.svg",
    rating: 4,
    stock: 8,
    description:
      "A coordinated collection of social media layouts for posts, stories and announcements. Customize the typography and colors for your brand.",
    format: "Editable design templates",
    license: "Personal and commercial projects",
  },
  {
    id: 3,
    title: "Design",
    category: "UI Design",
    price: 16,
    image: "/images/design.svg",
    rating: 4,
    stock: 0,
    description:
      "A colorful UI design collection with typography, shapes and reusable visual elements for digital projects.",
    format: "UI design resources",
    license: "Personal and commercial projects",
  },
];
export async function getProducts() {
  return products.map((product) => ({ ...product }));
}
export async function getProduct(id) {
  const product = products.find((entry) => String(entry.id) === String(id));
  return product ? { ...product } : null;
}

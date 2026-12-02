/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { cpus: 1 },
  async rewrites() {
    const origin = process.env.PRODUCTS_API_ORIGIN;
    return { beforeFiles: origin ? [
      { source: '/api/products', destination: new URL('/api/products', origin).href },
    ] : [] };
  },
  async redirects() {
    return [{ source: '/', destination: '/products', permanent: false }];
  },
};
export default nextConfig;

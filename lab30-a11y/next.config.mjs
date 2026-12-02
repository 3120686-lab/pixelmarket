/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { cpus: 1 },
  async redirects() {
    return [{ source: '/', destination: '/products', permanent: false }];
  },
};
export default nextConfig;

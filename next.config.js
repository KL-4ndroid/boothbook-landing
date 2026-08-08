/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    qualities: [75, 90],
  },
  turbopack: {
    root: __dirname,
  },
};

module.exports = nextConfig;

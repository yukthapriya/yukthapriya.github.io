/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export", // static site for GitHub Pages
  images: { unoptimized: true },
  trailingSlash: true,
  transpilePackages: ["three"],
};
export default nextConfig;

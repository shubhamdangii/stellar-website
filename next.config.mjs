// Static export so the site can be hosted free on GitHub Pages.
// On GitHub Pages the site lives under /stellar-website, so the deploy
// workflow sets NEXT_PUBLIC_BASE_PATH. Locally (and later on
// stellardesignco.in) it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;

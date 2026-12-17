import type { NextConfig } from "next";

// Static export: the whole site builds to plain HTML, CSS and a little JS,
// so it loads fast and can be hosted anywhere (Vercel, Netlify, GitHub Pages).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;

import type { NextConfig } from "next";

/** GitHub Pages project site: https://atolc.github.io/cubo-recap/ */
const basePath = process.env.NEXT_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  reactCompiler: true,
  transpilePackages: ["ues-ui"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

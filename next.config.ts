import type { NextConfig } from "next";
const isExport = process.env.NEXT_EXPORT === 'true';
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: isExport ? '' : '', // ou coloca o caminho da pasta onde vai hospedar
  assetPrefix: isExport ? './' : '',
  images: {
    unoptimized: true, // <- isso desativa otimização
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;

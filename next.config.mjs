/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export', // Disabled to allow API routes
  basePath: process.env.NODE_ENV === 'development' ? '' : '/prompt-optimizer',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

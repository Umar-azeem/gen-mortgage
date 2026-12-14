/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Old "Refinance" nav link pointed at a privacy page; send it to the real program.
      { source: "/Refinance", destination: "/loan-programs/refinance", permanent: true },
      { source: "/refinance", destination: "/loan-programs/refinance", permanent: true },
      // Leftover template pages removed.
      { source: "/services", destination: "/loan-programs", permanent: true },
      { source: "/services/:slug", destination: "/loan-programs", permanent: true },
    ];
  },
};

export default nextConfig;

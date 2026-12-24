/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old links used an /en prefix.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: false },
      { source: "/en/:path*", destination: "/:path*", permanent: false },
    ];
  },
};

export default nextConfig;

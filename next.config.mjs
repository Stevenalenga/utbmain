/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/ua-foundation", destination: "/about-ecosystem#foundation", permanent: false },
      { source: "/consultancy", destination: "/work-ucei#uaas", permanent: false },
      { source: "/platforms", destination: "/about-ecosystem#platforms", permanent: false },
      { source: "/uganda", destination: "/about-ecosystem#footprint", permanent: false },
      { source: "/events", destination: "/knowledge-events#events", permanent: false },
      { source: "/news", destination: "/knowledge-events#news", permanent: false },
      { source: "/news/:path*", destination: "/knowledge-events#news", permanent: false },
      { source: "/contact", destination: "/partner-connect", permanent: false },
    ];
  },
};

export default nextConfig;

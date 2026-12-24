import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Domain relay (docs/decisions.md): Charles's Zyon domains point at this
      // Vercel project and land on Jean's page. Temporary (307) because a Zyon
      // domain may host the page itself later; no route change in the app.
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?(?:contactzyon|zyonservices)\\.com" }],
        destination: "https://www.brazusa.com/zyon",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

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
  async rewrites() {
    return [
      // Phoenix Nest Studio draft: a finished static site copied into public/phoenix (docs/decisions.md).
      // Next serves files in public by exact name only, so page addresses are mapped to their index.html.
      { source: "/phoenix", destination: "/phoenix/index.html" },
      { source: "/phoenix/:path*", destination: "/phoenix/:path*/index.html" },
      // A private page, locked (docs/decisions.md): one encrypted file in public/adriana.
      { source: "/adriana", destination: "/adriana/index.html" },
    ];
  },
  async headers() {
    // The locked page: never listed, never cached by a shared cache, and it tells other sites nothing about its visitors.
    const locked = [
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Cache-Control", value: "private, no-cache" },
    ];
    return [
      { source: "/adriana", headers: locked },
      { source: "/adriana/:path*", headers: locked },
    ];
  },
};

export default nextConfig;

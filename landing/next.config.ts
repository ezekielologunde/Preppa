import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transport and sniffing hygiene on both hosts. Deliberately no includeSubDomains or preload
  // (app.preppa.live is a separate project) and no CSP here yet.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

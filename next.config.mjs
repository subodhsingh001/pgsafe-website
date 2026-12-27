import { fileURLToPath } from "node:url";

const nextConfig = {
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  serverExternalPackages: [
    "pgsafe",
    "libpg-query",
  ],

  outputFileTracingIncludes: {
    "/api/analyze": [
      "./node_modules/pgsafe/**/*",
      "./node_modules/libpg-query/**/*",
      "./node_modules/chalk/**/*",
      "./node_modules/commander/**/*",
      "./node_modules/pg*/**/*",
      "./node_modules/postgres-*/**/*",
    ],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
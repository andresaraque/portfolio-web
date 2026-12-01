import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    const legacyFiles = [
      { file: "pj1.html", slug: "loan" },
      { file: "pj2.html", slug: "otp" },
      { file: "pj3.html", slug: "rates" },
      { file: "pj4.html", slug: "emma" },
    ] as const;

    const redirects = [
      ...legacyFiles.map(({ file, slug }) => ({
        source: `/projects/${file}`,
        destination: `/en/projects/${slug}`,
        permanent: true,
      })),
      ...legacyFiles.flatMap(({ file, slug }) =>
        (["en", "es"] as const).map((locale) => ({
          source: `/${locale}/projects/${file}`,
          destination: `/${locale}/projects/${slug}`,
          permanent: true,
        })),
      ),
    ];

    return redirects;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);

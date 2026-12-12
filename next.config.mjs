import { withSentryConfig } from '@sentry/nextjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/home/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/about-us/:path*',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/portfolio/luxe-fashion',
        destination: '/portfolio/easy2buy',
        permanent: true,
      },
      {
        source: '/portfolio/b2b-saas',
        destination: '/portfolio/lead-itoby',
        permanent: true,
      },
      {
        source: '/blog/b2b-lead-generation-google-maps-scraping-ai-audits',
        destination: '/blog/b2b-lead-generation-local-directory-ai-audits',
        permanent: true,
      },
      // Asset safety redirects for legacy logo references
      {
        source: '/images/logo.png',
        destination: '/images/itoby-brand-logo.png',
        permanent: true,
      },
      {
        source: '/logo.png',
        destination: '/images/itoby-brand-logo.png',
        permanent: true,
      },
      // Consolidate cannibalizing service URLs into canonical owners
      {
        source: '/services/saas-development',
        destination: '/services/saas-development-company',
        permanent: true,
      },
      {
        source: '/services/web-development-company',
        destination: '/services/web-design',
        permanent: true,
      },
      {
        source: '/services/saas-development',
        destination: '/services/saas-development-company',
        permanent: true,
      },
      {
        source: '/services/mobile-app-development',
        destination: '/services/mobile-app',
        permanent: true,
      },
      {
        source: '/services/custom-software-development',
        destination: '/services/software-solutions',
        permanent: true,
      },
      // Consolidate duplicate industry URLs into canonical parent verticals
      {
        source: '/industries/insurance-software-development',
        destination: '/industries/insurance',
        permanent: true,
      },
      {
        source: '/industries/education-software-development',
        destination: '/industries/education',
        permanent: true,
      },
      {
        source: '/industries/manufacturing-software-development',
        destination: '/industries/manufacturing',
        permanent: true,
      },
      {
        source: '/industries/logistics-software-development',
        destination: '/industries/logistics',
        permanent: true,
      },
      {
        source: '/industries/retail-software-development',
        destination: '/industries/retail',
        permanent: true,
      },
      // Consolidate duplicate technology URLs into canonical tech hubs
      {
        source: '/technology/nextjs-development',
        destination: '/technology/nextjs',
        permanent: true,
      },
      {
        source: '/technology/react-development',
        destination: '/technology/react',
        permanent: true,
      },
      {
        source: '/technology/nodejs-development',
        destination: '/technology/nodejs',
        permanent: true,
      },
      {
        source: '/technology/python-development',
        destination: '/technology/python',
        permanent: true,
      },
      {
        source: '/services/custom-software-development',
        destination: '/services/software-solutions',
        permanent: true,
      },
      {
        source: '/services/mobile-app-development',
        destination: '/services/mobile-app',
        permanent: true,
      },
      {
        source: '/services/web-development-company',
        destination: '/services/web-design',
        permanent: true,
      },
      {
        source: '/services/saas-development',
        destination: '/services/saas-development-company',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'itobyinfotech.com',
          },
        ],
        destination: 'https://www.itobyinfotech.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.itobyinfotech.com',
          },
          {
            type: 'header',
            key: 'x-forwarded-proto',
            value: 'http',
          },
        ],
        destination: 'https://www.itobyinfotech.com/:path*',
        permanent: true,
      },
    ];
  },
  outputFileTracingRoot: path.join(__dirname),
  reactStrictMode: true,
  trailingSlash: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { dev }) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@': path.resolve(__dirname, 'src'),
    };
    if (dev) {
      config.cache = {
        type: 'memory',
      };
    }
    return config;
  },
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "itoby-infotech",

  project: "javascript-nextjs",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Tunnel route circumvents ad-blockers for error reporting.
  tunnelRoute: "/monitoring",

  webpack: {
    automaticVercelMonitors: true,
    treeshake: {
      removeDebugLogging: true,
    },
  },
});

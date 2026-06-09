import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone' as const,
  // Turbopack configuration is required in some setups for next-intl compatibility
  turbopack: {}, 
};

export default withNextIntl(nextConfig);
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // The admin page is left out of the public site; run it locally with admin.cmd (ADMIN=1).
  pageExtensions: process.env.ADMIN === '1' ? ['local.tsx', 'tsx', 'ts'] : ['tsx', 'ts'],
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Statischer Export. Ersetzt seit Next 13.3 das separate `next export`,
  // das in 13.5 deprecated ist. `next build` schreibt direkt nach out/.
  output: "export",
  reactStrictMode: true,
  swcMinify: true,
  compiler: {
    styledComponents: true,
  },
  images: {
    unoptimized: true,
  },
  // Kein headers() hier: Bei "output: export" gibt es keinen Next.js-Server,
  // der Header setzen könnte – Next bricht den Build dabei sogar ab.
  // Die Cache-Header setzt ausschließlich public/.htaccess (mod_expires /
  // mod_headers) auf dem Apache bei IONOS.
};

module.exports = nextConfig;

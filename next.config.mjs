// Plain JavaScript (not next.config.ts): Hostinger's build server can't load Next's native
// SWC compiler (old glibc), and the TypeScript config then fails to compile there.
// Tailwind is wired up in postcss.config.mjs, so it works with the webpack build too.

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;

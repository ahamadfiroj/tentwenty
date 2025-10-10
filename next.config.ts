import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  outputFileTracingExcludes: {
    '*': [
      'node_modules/@swc/core-linux-x64-gnu',
      'node_modules/@swc/core-linux-x64-musl',
      'node_modules/@esbuild/linux-x64',
      'node_modules/sharp',
      'node_modules/canvas',
      'node_modules/puppeteer',
    ],
  },
  outputFileTracingIncludes: {
    '/api/**/*': [
      './lib/**/*',
      './models/**/*',
      './node_modules/mongoose/**/*',
      './node_modules/bcryptjs/**/*',
      './node_modules/next-auth/**/*',
    ],
  },
};

export default nextConfig;

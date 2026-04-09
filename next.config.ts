import type { NextConfig } from "next";
import * as path from 'path';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  sassOptions: {
    includePaths: [path.join(__dirname, 'src/shared/styles')],
    prependData: `@use 'theme' as *;`,
  },
};

export default nextConfig;

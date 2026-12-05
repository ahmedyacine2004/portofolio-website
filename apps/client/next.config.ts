import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
  outputFileTracingExcludes: {
    '/*': ['./public/**/*.{gif,jpg,jpeg,mp3,mp4,png,svg,webp,glb}', './src/assets/**/*'],
  },
};

export default nextConfig;

import type { NextConfig } from 'next';

const isGithubPages = process.env.GITHUB_ACTIONS === 'true';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: isGithubPages ? '/guest-co' : '',
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? '/guest-co' : '',
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production'

const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@question-answer/component'],
  // 配置静态导出以支持 GitHub Pages
  ...(isProd
    ? {
        output: 'export',
        basePath: '/userful-question-and-answer',
        trailingSlash: true,
      }
    : {}),
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig


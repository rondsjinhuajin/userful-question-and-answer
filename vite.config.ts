import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  // 部署到 GitHub Pages（用户主页）时会被挂载在子路径下：
  // https://rondsjinhuajin.github.io/userful-question-and-answer/
  base: '/userful-question-and-answer/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})

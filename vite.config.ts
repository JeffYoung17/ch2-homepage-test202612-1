import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages 的项目站点挂在 /<仓库名>/ 子路径下，
  // 静态资源引用必须带上这个前缀，否则部署后 JS/CSS 会 404。
  base: '/ch2-homepage-test202612-1/',
  plugins: [react()],
})

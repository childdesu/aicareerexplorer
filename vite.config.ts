import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 相对路径：让构建产物在任意子路径下都能加载资源（GitHub Pages 项目站点 / 本地 file:// 都可用）
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173
  }
})

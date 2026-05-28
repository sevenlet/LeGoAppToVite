import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig({
  plugins: [vue({
    compilerOptions: {
      isCustomElement: (tag) => tag.startsWith('t-'),
    },
  })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      'vue': 'vue/dist/vue.esm-bundler.js',
    },
  },
  css: {
    preprocessorOptions: {},
    devSourcemap: false,
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: `assets/[name]-[hash].js`,
        chunkFileNames: `assets/[name]-[hash].js`,
        assetFileNames: `assets/[name]-[hash].[ext]`,
        cssFileNames: `assets/style-[hash].css`,
      },
    },
    // 压缩选项
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.warn', 'console.error'],
        passes: 3,
      },
      format: {
        comments: false,
      },
    },
    // 关闭 source map
    sourcemap: false,
    // 调整警告阈值
    chunkSizeWarningLimit: 1000,
  },
  server: {
    port: 3000,
    // 开发时启用预构建，加速启动
    optimizeDeps: {
      include: ['vue', 'vue-router', 'element-plus', 'axios', 'mitt', 'lodash'],
    },
  },
});

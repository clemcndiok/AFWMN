import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/',

  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: {
          // Core Vue libraries
          'vue-vendor': ['vue', 'vue-router'],
          
          // Main views
          'main-views': [
            '@/views/HomeView.vue',
            '@/views/AwardsView.vue',
            '@/views/VolunteerView.vue',
            '@/views/SponsorsView.vue',
            '@/views/EventView.vue'
          ],
          
          // Content views
          'content-views': [
            '@/views/GalleryView.vue',
            '@/views/ContactView.vue',
            '@/views/TicketsView.vue',
            '@/views/ShopView.vue'
          ],
          
          // Blog and articles
          'blog-views': [
            '@/views/BlogView.vue',
            '@/components/blog/BlogDetails.vue'
          ],
          
          // E-commerce features
          'ecommerce-views': [
            '@/views/CheckoutView.vue',
            '@/views/CheckoutSuccess.vue',
            '@/views/CheckoutFailed.vue',
            '@/components/shop/ProductDetails.vue',
            '@/components/tickets/TicketDetails.vue'
          ],
          
          // Route groups (these will be split by their internal lazy loading)
          'about-section': [
            '@/views/about/index.js'
          ],
          'model-section': [
            '@/views/model/index.js'
          ],
          'performer-section': [
            '@/views/performers/index.js'
          ],
          'designer-section': [
            '@/views/designers/index.js'
          ],
          'showcase-section': [
            '@/views/showcase/index.js'
          ]
        }
      }
    }
  },

  server: {
    host: true,
    port: 5173,

    watch: {
      usePolling: true,
      interval: 200,
    },

    hmr: {
      protocol: 'ws',
      host: 'localhost',
      port: 5173,
    },
  },

  preview: {
    host: true,
    port: 4173,
    allowedHosts: [
      'c7d062328688.ngrog-free.app',
    ],
  },
})
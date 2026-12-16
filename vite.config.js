import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
}
  import { defineConfig } from 'path'
  export default defineConfig({
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          about: resolve(__dirname, 'about.html'),
          contact: resolve(__dirname, 'contact.html'),
          blog: resolve(__dirname, 'blog.html'),
          blogPost: resolve(__dirname, 'blog-post1.html'),
          blogPost2: resolve(__dirname, 'blog-post2.html'),
          blogPost3: resolve(__dirname, 'blog-post3.html'),
        },
      },
    },
  })        
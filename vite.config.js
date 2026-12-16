import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        blog: resolve(__dirname, 'blog.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        blog_post1: resolve(__dirname, 'blog-post1.html'),
        blog_post2: resolve(__dirname, 'blog-post2.html'),
        blog_post3: resolve(__dirname, 'blog-post3.html'),
        blog_post4: resolve(__dirname, 'blog-post4.html'),
        blog_post5: resolve(__dirname, 'blog-post5.html'),
        blog_post6: resolve(__dirname, 'blog-post6.html'),
      },
    },
  },
});

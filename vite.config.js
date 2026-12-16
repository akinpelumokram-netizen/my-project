import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about.html"),
        contact: resolve(__dirname, "contact.html"),
        blog: resolve(__dirname, "blog.html"),
        blogPost1: resolve(__dirname, "blog-post1.html"),
        blogPost2: resolve(__dirname, "blog-post2.html"),
        blogPost3: resolve(__dirname, "blog-post3.html"),
        blogPost4: resolve(__dirname, "blog-post4.html"),
        blogPost5: resolve(__dirname, "blog-post5.html"),
        blogPost6: resolve(__dirname, "blog-post6.html"),
      },
    },
  },
});

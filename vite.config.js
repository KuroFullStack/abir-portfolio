import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // Deploying to Vercel, Cloudflare Pages, or Netlify? Leave this as-is.
  //
  // ONLY for GitHub Pages project sites (username.github.io/REPO), uncomment
  // and set this to your repo name, e.g. base: '/abir-portfolio/'
  // base: '/REPO_NAME/',
});

import { defineConfig } from 'astro/config';
import { site, base } from './scripts/location.mjs';

export default defineConfig({
  site, base, output: 'static', trailingSlash: 'always',
  publicDir: './.generated',
  devToolbar: { enabled: false },
  vite: { server: { fs: { deny: ['**/local/**','**/assets/**','**/.git/**','**/.env*','**/*.{crt,pem,key}'] } } },
});

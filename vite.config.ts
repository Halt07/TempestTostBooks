import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set by the deploy workflow: empty on the custom domain, "/RepoName" on github.io
export default defineConfig({
  base: `${process.env.BASE_PATH ?? ''}/`,
  plugins: [react()],
});

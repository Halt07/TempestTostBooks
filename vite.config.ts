import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set by the deploy workflow: empty on the custom domain, "/RepoName" on github.io
export default defineConfig({
  base: `${process.env.BASE_PATH ?? ''}/`,
  plugins: [react()],
  // For New Releases. A fixed date keeps the page the same in the browser as it was built; the nightly build moves it on
  define: { __BUILD_DATE__: JSON.stringify(new Date().toLocaleDateString('en-CA', { timeZone: 'America/Denver' })) },
});

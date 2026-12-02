import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
<<<<<<< HEAD
    port: 5172,
=======
    port: 5171,
>>>>>>> 68cefc1b06af2e6809becc9699f05019c0eba123
    open: true,
    host: true
  }
});

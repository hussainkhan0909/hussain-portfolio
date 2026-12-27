
import react from '@vitejs/plugin-react';

export default {
  base: '/hussain-portfolio/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001'
    }
  }
};

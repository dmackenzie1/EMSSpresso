import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function getHttpsOptions() {
  const certPath = path.resolve(__dirname, '../../.ssl/localhost.pem');
  const keyPath = path.resolve(__dirname, '../../.ssl/localhost-key.pem');

  if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
    return {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath)
    };
  }
  return false;
}

export default defineConfig({
  plugins: [react()],
  server: {
    https: getHttpsOptions()
  }
});

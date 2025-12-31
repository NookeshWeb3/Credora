import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
    root: 'frontend',
    build: {
        outDir: '../dist',
    },
    server: {
        port: 3000,
        open: true,
        fs: {
            allow: ['..'],
        },
    },
});

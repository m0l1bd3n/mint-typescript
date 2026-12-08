import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
    root: 'sources/browser',
    plugins: [vue()],
    base: './',
    resolve: {
        tsconfigPaths: true,
    },
    build: {
        outDir: '../../dist/browser',
        emptyOutDir: true,
    },
});

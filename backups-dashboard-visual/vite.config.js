import {adminApiPlugin} from './server/vite-admin.mjs';
import {defineConfig} from 'vite';
export default defineConfig({plugins:[adminApiPlugin()],server:{allowedHosts:['terminal.local']}});

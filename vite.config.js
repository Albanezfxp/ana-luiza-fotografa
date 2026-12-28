import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No build, troca os depoimentos sem autorização por uma lista vazia
const vazios = { '/src/content/depoimentos-dev.js': 'export default [];' };
const semAutorizacao = {
  name: 'sem-autorizacao',
  apply: 'build',
  enforce: 'pre',
  load(id) {
    const caminho = id.replace(/\\/g, '/');
    return Object.entries(vazios).find(([fim]) => caminho.endsWith(fim))?.[1] ?? null;
  }
};

export default defineConfig({ plugins: [semAutorizacao, react()] });

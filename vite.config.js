import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No build, troca as imagens de so-dev/ por uma lista vazia
const semProvisorias = {
  name: 'sem-provisorias',
  apply: 'build',
  enforce: 'pre',
  load(id) {
    return id.replace(/\\/g, '/').endsWith('/src/content/so-dev.js') ? 'export default {};' : null;
  }
};

export default defineConfig({ plugins: [semProvisorias, react()] });

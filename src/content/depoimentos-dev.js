// Depoimentos sem autorização. O vite.config.js esvazia este módulo no build.
const modulos = import.meta.glob('../assets/so-dev/depoimentos/dados.js', { eager: true, import: 'default' });
export default Object.values(modulos)[0] ?? [];

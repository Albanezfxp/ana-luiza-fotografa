import soDev from './so-dev.js';

const publicas = import.meta.glob('../assets/fotos/*.webp', { eager: true, import: 'default' });

export const foto = (nome, alt, extra) => ({ src: publicas[`../assets/fotos/${nome}.webp`], alt, ...extra });
export const provisoria = (nome, alt, title) => ({
  src: soDev[`../assets/so-dev/${nome}.webp`],
  alt,
  title,
  subtitle: 'Imagem provisória',
  provisoria: true
});
const existentes = lista => lista.filter(item => item.src);

// Lida em blocos de 3, um por coluna
export const fotosTransicao = existentes([
  foto('gravando-de-costas', 'Ana Luiza de costas, gravando com o celular'),
  provisoria('casamento-casal-abraco', 'Casal de noivos abraçado'),
  foto('gravando-festa-baloes', 'Ana Luiza gravando uma festa com balões azuis'),
  provisoria('empresas-luminarias-vitrine', 'Luminárias acesas em uma vitrine'),
  foto('retrato-celular', 'Ana Luiza com o celular na frente de um dos olhos'),
  provisoria('aniversario-faisca-luzes', 'Vela de faísca acesa no escuro'),
  provisoria('casamento-aliancas-maos', 'Mãos segurando as alianças'),
  foto('editando-no-celular', 'Ana Luiza editando um vídeo no celular'),
  provisoria('infantil-baloes-coloridos', 'Balões coloridos'),
  provisoria('celular-gravando-luzes', 'Celular gravando luzes à noite'),
  provisoria('pendente-festa-1-ano', 'Gravação de uma festa de 1 ano com decoração amarela'),
  foto('gravando-festa-luzes', 'Ana Luiza gravando a festa sob luzes coloridas')
]);

// Só fotos feitas pela Ana. Trocar as provisórias quando o material chegar.
export const fotosCarrossel = existentes([
  provisoria('casamento-mesa-flores', 'Mesa de casamento com flores e taças', 'Decoração de casamento'),
  provisoria('casamento-noiva-buque-escuro', 'Noiva segurando o buquê', 'Casamento'),
  provisoria('aniversario-bolo-chocolate', 'Bolo de aniversário de chocolate com velas', 'Aniversário'),
  provisoria('formatura-capelo-sorriso', 'Formanda sorrindo de capelo', 'Formatura'),
  provisoria('empresas-cafe-interior', 'Interior de uma cafeteria com clientes', 'Empresas'),
  provisoria('aniversario-vela-faisca', 'Vela de faísca acesa', 'Hora do parabéns'),
  provisoria('casamento-sapatos-noivos', 'Sapatos dos noivos', 'Detalhes do casal'),
  provisoria('empresas-maquiagem-paleta', 'Paleta de maquiagem e pincéis', 'Produtos')
]);

const arquivos = import.meta.glob('../assets/fotos/*.webp', { eager: true, import: 'default' });
const midias = import.meta.glob('../assets/videos/*.{webp,mp4}', { eager: true, import: 'default' });

export const foto = (nome, alt, title) => ({ src: arquivos[`../assets/fotos/${nome}.webp`], alt, title });
// A capa aparece até o vídeo tocar e no lugar dele com movimento reduzido
export const video = (nome, alt) => ({
  src: midias[`../assets/videos/${nome}.webp`],
  video: midias[`../assets/videos/${nome}.mp4`],
  alt
});

// Lida em blocos de 3, um por coluna
export const fotosTransicao = [
  foto('gravando-de-costas', 'Ana Luiza de costas, gravando com o celular'),
  foto('casamento-igreja', 'Casal dançando em frente a uma igreja'),
  foto('gravando-festa-baloes', 'Ana Luiza gravando uma festa com balões azuis'),
  foto('loja-vendedora', 'Vendedora mostrando uma peça de roupa na loja'),
  foto('palestra-palco', 'Palestrante no palco ao lado do telão'),
  foto('aniversario-bolo-faisca', 'Bolo de aniversário com vela de faísca acesa'),
  foto('casamento-sorriso', 'Noiva sorrindo abraçada ao noivo'),
  foto('editando-no-celular', 'Ana Luiza editando um vídeo no celular'),
  foto('infantil-fundo-do-mar', 'Mesa de festa com tema fundo do mar'),
  foto('stories-no-celular', 'Celular mostrando os stories de uma festa'),
  foto('evento-conversa', 'Grupo conversando em um evento'),
  foto('gravando-festa-luzes', 'Ana Luiza gravando a festa sob luzes coloridas')
];

// Só fotos feitas pela Ana
export const fotosCarrossel = [
  foto('casamento-igreja', 'Casal dançando em frente a uma igreja', 'Uma dança em frente à igreja'),
  foto('infantil-fundo-do-mar', 'Mesa de festa com tema fundo do mar', 'Festa no fundo do mar, com concha e balões'),
  foto('loja-inauguracao', 'Mulher sorrindo em uma loja decorada com balões', 'Dia de inauguração na loja'),
  foto('casamento-beijo-na-mao', 'Noivo beijando a mão da noiva em uma escadaria', 'Beijo na mão na escadaria'),
  foto('aniversario-bolo-faisca', 'Bolo de aniversário com vela de faísca acesa', 'Vela de faísca no bolo de 2 anos'),
  foto('marca-bolsa', 'Bolsa azul de um evento em frente ao painel', 'A bolsa do evento em frente ao painel'),
  foto('casamento-de-maos-dadas', 'Casal de mãos dadas diante de uma parede de pedra', 'De mãos dadas diante do muro de pedra'),
  foto('infantil-doces-caranguejo', 'Doces decorados com caranguejos cor-de-rosa', 'Doces de caranguejo com laço de cetim'),
  foto('loja-etiqueta', 'Etiqueta em uma peça de roupa clara', '“Esta peça foi feita para você”'),
  foto('casamento-abraco', 'Noiva sorrindo abraçada ao noivo', 'O sorriso dela no abraço'),
  foto('infantil-fazendinha', 'Decoração de festa com tema fazendinha', 'Fazendinha cor-de-rosa com trator e bichinhos')
];

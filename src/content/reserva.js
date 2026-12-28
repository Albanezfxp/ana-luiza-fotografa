const arquivos = import.meta.glob('../assets/reserva/*.webp', { eager: true, import: 'default' });
const arquivo = (nome, tamanho) => arquivos[`../assets/reserva/${nome}-${tamanho}.webp`];

// Versões de cada foto: 1000 px, 1500 px (celular e tela densa; só nas que passam disso) e a maior que o original permite.
// O navegador escolhe pela tela. Sem a do meio, o celular abria a maior: o dobro da memória para o mesmo resultado
// foco: ponto do assunto, em % da foto; guia o corte com a faixa aberta ou fechada
const tipo = (nome, arq, alt, w, h, foco) => ({
  nome,
  foto: { src: arquivo(arq, 'm'), srcSet: [[arquivo(arq, 'm'), 1000], [arquivo(arq, 'i'), 1500], [arquivo(arq, 'g'), w]].filter(([url]) => url).map(([url, largura]) => `${url} ${largura}w`).join(', '), w, h, alt },
  foco
});

export const tipos = [
  tipo('Casamento', 'casamento', 'Casal dançando em frente a uma igreja', 2160, 2700, [50, 52]),
  tipo('Aniversário', 'aniversario', 'Bolo de aniversário com vela de faísca acesa', 1440, 1800, [47, 34]),
  // Falta foto de formatura: trocar quando a Ana enviar
  tipo('Formatura', 'formatura', 'Ana Luiza gravando a festa sob luzes coloridas', 1080, 1920, [55, 32]),
  tipo('Infantil e família', 'infantil', 'Mesa de festa com tema fundo do mar', 2160, 2880, [48, 40]),
  tipo('Empresa ou marca', 'empresa', 'Bolsa azul de um evento em frente ao painel', 2160, 2880, [46, 62]),
  tipo('Outro', 'outro', 'Grupo conversando em um evento', 2160, 2880, [46, 68])
];

export const passos = [
  ['Me chame', 'Conte qual é o evento, a data e a cidade.'],
  ['Receba o orçamento', 'O valor depende do que você precisa. Fora de João Pessoa e região, o deslocamento é calculado à parte.'],
  ['Confirme a data', 'A reserva vale com o pagamento de 50% do valor. O restante combinamos na contratação.']
];

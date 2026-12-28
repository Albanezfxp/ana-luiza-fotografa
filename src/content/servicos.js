import { foto, video } from './fotos.js';

// forma: proporção do visor
const quadro = (imagem, forma) => ({ ...imagem, forma });

export const servicos = [
  {
    grupo: 'Celebrações',
    itens: [
      { nome: 'Casamentos', foto: quadro(foto('casamento-igreja', 'Casal dançando em frente a uma igreja'), 0.75) },
      { nome: 'Aniversários e eventos sociais', foto: quadro(foto('aniversario-bolo-faisca', 'Bolo de aniversário com vela de faísca acesa'), 0.75) },
      // Falta foto de formatura: trocar quando a Ana enviar
      { nome: 'Formaturas', foto: quadro(foto('gravando-festa-luzes', 'Ana Luiza gravando a festa sob luzes coloridas'), 0.75) },
      { nome: 'Chá revelação e eventos familiares', foto: quadro(foto('gravando-festa-baloes', 'Ana Luiza gravando uma festa com balões azuis'), 0.75) },
      { nome: 'Mêsversários e eventos infantis', foto: quadro(foto('infantil-fundo-do-mar', 'Mesa de festa com tema fundo do mar'), 0.75) }
    ]
  },
  {
    grupo: 'Empresas e marcas',
    itens: [
      { nome: 'Inaugurações', foto: quadro(foto('loja-inauguracao', 'Mulher sorrindo em uma loja decorada com balões'), 0.75) },
      { nome: 'Palestras e eventos corporativos', foto: quadro(foto('palestra-palco', 'Palestrante no palco ao lado do telão'), 0.75) },
      { nome: 'Divulgação de lojas e empresas', foto: quadro(video('loja', 'Vídeo de uma loja: vendedora, etiqueta e tênis'), 0.75) },
      { nome: 'Conteúdo para produtos e serviços', foto: quadro(video('trancas', 'Vídeo de um estúdio de tranças: mãos trançando o cabelo'), 0.75) }
    ]
  },
  {
    grupo: 'Formatos',
    itens: [
      { nome: 'Fotos e vídeos com celular', foto: quadro(foto('gravando-de-costas', 'Ana Luiza de costas, gravando com o celular'), 0.75) },
      { nome: 'Criação e edição de Reels', foto: quadro(foto('editando-no-celular', 'Ana Luiza editando um vídeo no celular'), 0.75) },
      { nome: 'Stories em tempo real', foto: quadro(video('stories', 'Vídeo de um celular passando os stories de uma festa'), 0.75) }
    ]
  }
];

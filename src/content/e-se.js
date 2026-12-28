import { foto } from './fotos.js';

// Respostas da Ana no briefing. A pergunta completa o título "E se".
// giro (graus) e desce (rem): posição de cada foto na mesa
export const duvidas = [
  {
    pergunta: 'eu quiser garantir a data?',
    resposta: 'Reserve com 50%',
    detalhe: 'A data fica confirmada com metade do valor do serviço. O restante combinamos na contratação.',
    foto: foto('casamento-abraco', 'Noiva sorrindo abraçada ao noivo'),
    giro: -4,
    desce: 1.2
  },
  {
    pergunta: 'eu precisar de tudo rápido?',
    resposta: 'De 24h a\u00a048h',
    detalhe: 'É o prazo de entrega, conforme o material e o serviço contratado.',
    foto: foto('editando-no-celular', 'Ana Luiza editando um vídeo no celular'),
    giro: 2.5,
    desce: -0.4
  },
  {
    pergunta: 'for em outra cidade?',
    resposta: 'Sim, eu vou',
    detalhe: 'Atendo João Pessoa e região. Para outros lugares, calculo o deslocamento à parte.',
    foto: foto('casamento-igreja', 'Casal dançando em frente a uma igreja'),
    giro: -1.5,
    desce: 0.8
  },
  {
    pergunta: 'alguém não puder ir?',
    resposta: 'Acompanha pelos Stories',
    detalhe: 'Publico em tempo real, enquanto tudo acontece. Depois chegam as fotos e os vídeos editados.',
    foto: foto('stories-no-celular', 'Celular mostrando os stories de uma festa'),
    giro: 3,
    desce: -0.6
  },
  {
    pergunta: 'eu quiser só uma parte?',
    resposta: 'Contrate avulso',
    detalhe: 'Escolha um serviço só ou monte conforme a sua necessidade.',
    foto: foto('loja-vendedora', 'Vendedora mostrando uma peça de roupa na loja'),
    giro: -3,
    desce: 1
  }
];

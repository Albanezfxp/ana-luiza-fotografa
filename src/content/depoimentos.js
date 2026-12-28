// Prints sem nome nem telefone das clientes.
// marcas: [x, y, largura, altura] em px do print original. trecho: [início, fim] em px, entre duas linhas, para prints longos.
import anos2000 from '../assets/depoimentos/festa-anos-2000.webp';
import olhar from '../assets/depoimentos/olhar-sensivel.webp';
import especial from '../assets/depoimentos/registrou-tudo-especial.webp';
import celular from '../assets/depoimentos/impecaveis-pelo-celular.webp';
import elogiados from '../assets/depoimentos/fotos-e-videos-elogiados.webp';
import amou from '../assets/depoimentos/todo-mundo-amou.webp';

export default [
  {
    id: 'olhar', src: olhar, w: 1104, h: 2106, trecho: [875, 1657],
    frase: ['Parabéns por ter esse ', 'olhar tão sensível'],
    pontos: ['Amou as fotos e vai postar todas', 'Elogiou o meu olhar', 'Percebeu o quanto amo o que faço'],
    marcas: [[598, 914, 389, 48], [528, 980, 426, 48], [87, 1048, 204, 46], [230, 1500, 643, 42], [89, 1566, 126, 40]],
    texto: 'Amiga, estou babando REAL nessas fotos. Amei muito, juro. Muito obrigada por esses registros e por todo o trabalho incrível. Você arrasa demais! Parabéns por ter esse olhar tão sensível e por ser tão nítido o quanto você ama o que faz. Deus abençoe você e o seu trabalho, Ana. Amei demais. Estou MUITO feliz com essas fotos lindas. Vou postar TODAS. Muito obrigada Ana.'
  },
  {
    id: 'anos2000', src: anos2000, w: 1290, h: 1290, trecho: [0, 690],
    frase: ['Aquele ', 'estilo anos 2000', ' que eu tanto queria'],
    pontos: ['A festa saiu com a cara que ela queria', 'Gostou das fotos, dos vídeos e dos stories', 'Indica o meu trabalho'],
    marcas: [[909, 248, 103, 48], [88, 316, 320, 48], [503, 453, 416, 48], [90, 521, 598, 48], [89, 725, 359, 47]],
    texto: 'Ana Luiza, você foi simplesmente incrível! Eu amei demais o seu trabalho, de verdade! Todas as fotos ficaram impecáveis, os vídeos, os stories... tudo ficou perfeito! Você conseguiu transmitir exatamente a proposta da minha festa, com aquele estilo anos 2000 que eu tanto queria. Amei cada detalhe da cobertura! Super te indico! Tenho certeza de que qualquer pessoa que contratar seu trabalho vai ficar tão apaixonada quanto eu, porque você é extremamente talentosa e entrega um trabalho impecável. Muito obrigada por registrar cada momento de uma forma tão especial!'
  },
  {
    id: 'celular', src: celular, w: 1170, h: 639,
    frase: ['Não tem quem diga que ', 'foi pelo celular'],
    pontos: ['Achou o resultado impecável', 'Ninguém diria que foi feito com celular'],
    marcas: [[83, 151, 248, 47], [83, 266, 662, 46], [81, 332, 147, 38]],
    texto: 'Menina. Impecáveis. Não tem quem diga que foi pelo celular. Parabéns. Amei.'
  },
  {
    id: 'especial', src: especial, w: 1170, h: 681,
    frase: ['Registrou tudo de um ', 'jeito tão especial'],
    pontos: ['Achou as fotos lindas e amou cada detalhe', 'Ficou muito feliz com o resultado', 'Agradeceu o carinho e o cuidado'],
    marcas: [[330, 243, 457, 47], [78, 309, 392, 47], [548, 507, 316, 47], [81, 568, 235, 43]],
    texto: 'Eu amei muito seu trabalho! As fotos ficaram lindas, você conseguiu registrar tudo de um jeito tão especial. Amei cada detalhe e fiquei muito feliz com o resultado. Muito obrigada pelo carinho e pelo cuidado!'
  },
  {
    id: 'elogiados', src: elogiados, w: 1170, h: 528,
    frase: ['Suas fotos e vídeos foram ', 'muito elogiados'],
    pontos: ['As fotos e os vídeos receberam elogios', 'Escreveu para me agradecer'],
    marcas: [[81, 135, 726, 40], [81, 202, 243, 47]],
    texto: 'Olha, muito obrigado. Suas fotos e vídeos foram muito elogiados, viu? Obrigada.'
  },
  {
    id: 'amou', src: amou, w: 811, h: 225,
    frase: ['Todo mundo ', 'amou as fotos'],
    pontos: ['As fotos agradaram a todo mundo', 'O meu trabalho foi elogiado'],
    marcas: [[62, 42, 585, 36], [63, 94, 489, 48]],
    texto: 'Todo mundo amou as fotos e elogiaram seu trabalho.'
  }
];

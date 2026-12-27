import { foto, provisoria } from './fotos.js';

// forma: proporção do visor; real: proporção do arquivo; foco: ponto do assunto, em % da foto
const quadro = (imagem, forma, real, foco) => ({ ...imagem, forma, real, foco });

const costas = quadro(foto('gravando-de-costas', 'Ana Luiza de costas, gravando com o celular'), 0.75, 0.563, [48, 43]);
const festa = quadro(foto('gravando-festa-baloes', 'Ana Luiza gravando uma festa com balões azuis'), 0.75, 0.563, [62, 38]);
const luzes = quadro(foto('gravando-festa-luzes', 'Ana Luiza gravando a festa sob luzes coloridas'), 0.75, 0.563, [60, 36]);
const retrato = quadro(foto('retrato-celular', 'Ana Luiza com o celular na frente de um dos olhos'), 0.75, 0.667, [40, 27]);
const editando = quadro(foto('editando-no-celular', 'Ana Luiza editando um vídeo no celular'), 0.75, 0.563, [82, 78]);

// Sem a provisória (no build), entra uma foto da Ana trabalhando
const ate = (provisoria, reserva) => (provisoria.src ? provisoria : reserva);

// Trocar cada provisória pela foto real do serviço quando o material chegar
export const servicos = [
  {
    grupo: 'Celebrações',
    itens: [
      { nome: 'Casamentos', foto: ate(quadro(provisoria('casamento-noiva-buque-escuro', 'Noiva segurando o buquê'), 1.5, 1.5, [46, 52]), costas) },
      { nome: 'Aniversários e eventos sociais', foto: ate(quadro(provisoria('aniversario-vela-faisca', 'Vela de faísca acesa'), 1.5, 1.5, [47, 52]), luzes) },
      { nome: 'Formaturas', foto: ate(quadro(provisoria('formatura-capelo-sorriso', 'Formanda sorrindo de capelo'), 1.5, 1.5, [46, 38]), retrato) },
      { nome: 'Chá revelação e eventos familiares', foto: festa },
      { nome: 'Mêsversários e eventos infantis', foto: ate(quadro(provisoria('infantil-baloes-coloridos', 'Balões coloridos'), 1, 0.859, [50, 30]), costas) }
    ]
  },
  {
    grupo: 'Empresas e marcas',
    itens: [
      { nome: 'Inaugurações', foto: ate(quadro(provisoria('empresas-cafe-interior', 'Interior de uma cafeteria com clientes'), 0.75, 0.667, [70, 56]), luzes) },
      { nome: 'Palestras e eventos corporativos', foto: ate(quadro(provisoria('celular-gravando-luzes', 'Celular gravando luzes à noite'), 1.5, 1.5, [49, 50]), retrato) },
      { nome: 'Divulgação de lojas e empresas', foto: ate(quadro(provisoria('empresas-luminarias-vitrine', 'Luminárias acesas em uma vitrine'), 0.75, 0.667, [37, 50]), costas) },
      { nome: 'Conteúdo para produtos e serviços', foto: ate(quadro(provisoria('empresas-maquiagem-paleta', 'Paleta de maquiagem e pincéis'), 1.5, 1.5, [42, 62]), festa) }
    ]
  },
  {
    grupo: 'Conteúdo',
    itens: [
      { nome: 'Fotos e vídeos mobile', foto: retrato },
      { nome: 'Criação e edição de Reels', foto: editando },
      { nome: 'Storymaker em tempo real', foto: luzes }
    ]
  }
];

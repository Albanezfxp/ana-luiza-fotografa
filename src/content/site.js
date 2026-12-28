const conversa = mensagem => `https://wa.me/5583988992653?text=${encodeURIComponent(mensagem)}`;

export const whatsapp = conversa(
  'Olá! Vim pelo seu site e gostaria de conhecer melhor seus serviços e solicitar um orçamento. Poderia me passar mais informações?'
);
const emBarras = iso => iso.split('-').reverse().join('/');
// Só entra na mensagem o que a pessoa preencheu
export const whatsappReserva = ({ tipo, inicio, fim, semData, cidade }) => {
  const itens = [
    tipo && `Evento: ${tipo}.`,
    inicio ? (fim ? `Datas: ${emBarras(inicio)} a ${emBarras(fim)}.` : `Data: ${emBarras(inicio)}.`) : semData && 'Data: ainda não sei.',
    cidade && `Cidade: ${cidade}.`
  ].filter(Boolean);
  return itens.length
    ? conversa(`Olá! Vim pelo seu site e gostaria de solicitar um orçamento. ${itens.join(' ')} Poderia me passar mais informações?`)
    : whatsapp;
};
export const whatsappDuvida = conversa('Olá! Vim pelo seu site e tenho uma dúvida.');
export const instagram = 'https://www.instagram.com/analuiza_videomaker';

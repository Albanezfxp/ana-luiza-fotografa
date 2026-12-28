import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Trechos da rolagem: nome no navegador (ViewTimeline) e o equivalente no ScrollTrigger
export const travessia = { de: 'cover 0%', ate: 'cover 100%', start: 'top bottom', end: 'bottom top' };
export const saida = { de: 'exit-crossing 0%', ate: 'exit-crossing 100%', start: 'top top', end: 'bottom top' };

// Prende animações à rolagem de uma seção. lista: [[elemento, quadros], ...]
// O navegador as move fora da thread principal: não custam script nem estilo por quadro.
// Longe da tela elas são desligadas, porque cada animação viva pesa em todos os quadros da página; antes de voltar, são refeitas.
// Sem ViewTimeline (Firefox), as mesmas animações ficam pausadas e o ScrollTrigger acerta o relógio delas.
export function prender(secao, lista, trecho = travessia) {
  const nativo = 'ViewTimeline' in window;
  let vivas = [];
  let gatilho;

  const ligar = () => {
    if (vivas.length) return;
    const opcoes = nativo
      ? { timeline: new window.ViewTimeline({ subject: secao }), rangeStart: trecho.de, rangeEnd: trecho.ate, fill: 'both' }
      : { duration: 1000, fill: 'both' };
    vivas = lista.map(([alvo, quadros]) => alvo.animate(quadros, opcoes));
    if (nativo) return;
    vivas.forEach(a => a.pause());
    const acertar = ({ progress }) => vivas.forEach(a => { a.currentTime = progress * 1000; });
    gatilho = ScrollTrigger.create({ trigger: secao, start: trecho.start, end: trecho.end, onUpdate: acertar, onRefresh: acertar });
  };
  const desligar = () => {
    gatilho?.kill();
    gatilho = undefined;
    vivas.forEach(a => a.cancel());
    vivas = [];
  };

  const perto = new IntersectionObserver(leituras => (leituras.at(-1).isIntersecting ? ligar() : desligar()), { rootMargin: '50% 0px' });
  perto.observe(secao);
  return () => {
    perto.disconnect();
    desligar();
  };
}

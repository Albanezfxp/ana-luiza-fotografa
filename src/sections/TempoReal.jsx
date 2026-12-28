import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import video from '../assets/videos/gravando-festa.mp4';
import capa from '../assets/videos/gravando-festa.webp';
import gravado from '../assets/fotos/aniversario-bolo-faisca.webp';
import retrato from '../assets/miniaturas/avatar.webp';
import quadro1 from '../assets/miniaturas/aniversario-bolo-faisca.webp';
import quadro2 from '../assets/miniaturas/infantil-fazendinha.webp';
import quadro3 from '../assets/miniaturas/infantil-fundo-do-mar.webp';
import quadro4 from '../assets/miniaturas/infantil-doces-caranguejo.webp';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const quadros = [quadro1, quadro2, quadro3, quadro4];
const passos = [
  ['Gravo', 'O momento acontece e eu já estou com o celular na mão.'],
  ['Publico', 'Os Stories entram no ar durante o evento.'],
  ['Entrego', 'Envio as fotos e os vídeos editados de 24h a 48h depois.']
];

const Coracao = props => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path d="M12 20.5 4.2 12.9a5 5 0 0 1 0-7.1 5 5 0 0 1 7.1 0l.7.7.7-.7a5 5 0 0 1 7.1 0 5 5 0 0 1 0 7.1z" />
  </svg>
);

const TopoStory = ({ completo }) => (
  <div className="story__topo">
    <i className="story__barra"><b /></i>
    <div>
      <img src={retrato} alt="" />
      <span>{completo ? 'analuiza_videomaker' : 'Ana Luiza'}</span>
      {completo && <small>agora</small>}
    </div>
  </div>
);

// Carrega cedo e toca só em cena. Um único vídeo: cada vídeo extra derruba a fluidez
function useVideo(raiz) {
  useEffect(() => {
    const secao = raiz.current;
    const filme = secao.querySelector('video');
    const relogio = secao.querySelector('.camera__tempo');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const marcar = () => {
      const texto = `00:0${Math.floor(filme.currentTime)}`;
      if (relogio.textContent !== texto) relogio.textContent = texto;
    };
    // O navegador pode entregar várias leituras juntas: vale a última
    const carregar = new IntersectionObserver(
      leituras => {
        if (!leituras.at(-1).isIntersecting) return;
        carregar.disconnect();
        filme.preload = 'auto';
        // Uma imagem por vez: decodificar todas juntas disputa com a rolagem
        [...secao.querySelectorAll('img')].reduce((fila, img) => fila.then(() => img.decode()).catch(() => {}), Promise.resolve());
      },
      { rootMargin: '60% 0px' }
    );
    const tocar = new IntersectionObserver(
      leituras => {
        const perto = leituras.at(-1).isIntersecting;
        secao.toggleAttribute('data-perto', perto); // liga as camadas da cena, no CSS
        if (perto) filme.play().catch(() => {});
        else filme.pause();
      },
      { rootMargin: '30% 0px' }
    );
    carregar.observe(secao);
    tocar.observe(secao);
    filme.addEventListener('timeupdate', marcar);
    return () => {
      carregar.disconnect();
      tocar.disconnect();
      filme.removeEventListener('timeupdate', marcar);
      filme.pause();
    };
  }, [raiz]);
}

// Só transform e opacity: nada aqui pode redesenhar o celular a cada quadro
function animar(raiz, largo) {
  const q = gsap.utils.selector(raiz);
  const [palco] = q('.tr__palco');
  const [fone] = q('.tr__fone');
  const FOCO = 0.32; // altura do vídeo em que está o celular da Ana
  const fw = () => fone.offsetWidth;
  const fh = () => fone.offsetHeight;
  const cobrir = () => {
    const alvo = fone.offsetTop + fh() * FOCO;
    return 1.22 * Math.max(palco.clientWidth / fw(), alvo / (fh() * FOCO), (palco.clientHeight - alvo) / (fh() * (1 - FOCO)));
  };
  const longe = () => Math.min(fw() * 2, palco.clientWidth / 2 - fw() * 0.31 - 24);
  const lado = () => Math.min(fw() * 0.8, palco.clientWidth / 2 - fw() * 0.31 - 6);

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: { trigger: q('.tr__trilho')[0], start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true }
  });

  // 1. A festa recua até caber no celular
  tl.fromTo(fone, { scale: cobrir, transformOrigin: `50% ${FOCO * 100}%`, transformPerspective: 1100 }, { scale: 1, duration: 1.9 }, 0)
    .to(q('.tr__titulo'), { yPercent: -60, autoAlpha: 0, duration: 0.8, ease: 'power2.in' }, 0.25)
    .to(q('.tr__sombra'), { opacity: 0, duration: 1 }, 0.4)
    .fromTo(q('.camera'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.7)
    .from(q('.camera__foco'), { scale: 1.7, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, 1.95)
    .from(q('.tr__passos'), { opacity: 0, duration: 0.4 }, 1.4);

  // Textos e barras, no ritmo dos Stories
  const trocas = [1.5, 3.7, 6.5, 10];
  q('.tr__passo').forEach((el, i) => {
    tl.fromTo(el, { opacity: 0, y: 46 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, trocas[i] + 0.1);
    if (i < 2) tl.to(el, { opacity: 0, y: -46, duration: 0.45, ease: 'power2.in' }, trocas[i + 1] - 0.35);
    tl.fromTo(q('.tr__barras b')[i], { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: trocas[i + 1] - trocas[i] }, trocas[i]);
  });

  // 2. O disparo publica: a tela passa a mostrar o que a Ana gravou e o anel do Story contorna o aparelho
  tl.to(q('.camera__disparo b'), { scale: 0.7, duration: 0.18, yoyo: true, repeat: 1 }, 3)
    .to(q('.tr__video'), { scale: 0.86, duration: 0.35 }, 3.2)
    .to(q('.camera'), { autoAlpha: 0, duration: 0.25 }, 3.25)
    .fromTo(q('.tr__gravado'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 3.3)
    .fromTo(q('.tr__anel'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power3.out' }, 3.35)
    .to(q('.tr__video'), { scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, 3.7)
    .fromTo(q('.tr__tela .story'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 3.75)
    .fromTo(q('.tr__tela .story__barra b'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 2.4 }, 3.9)
    .to(fone, { rotationY: largo ? -16 : 0, rotationZ: largo ? 1.5 : 0, duration: 1.1 }, 3.7);

  // Quem está longe assiste ao mesmo tempo
  const destinos = largo
    ? [{ x: () => longe() * 0.58, y: () => -fh() * 0.09, r: -5 }, { x: longe, y: () => fh() * 0.1, r: 6 }]
    : [{ x: () => -lado(), y: () => -fh() * 0.12, r: -9 }, { x: lado, y: () => fh() * 0.12, r: 9 }];
  q('.tr__longe').forEach((el, i) => {
    const d = destinos[i];
    tl.fromTo(el, { x: 0, y: 0, rotation: 0, scale: 0.8, autoAlpha: 0 }, { x: d.x, y: d.y, rotation: d.r, scale: 1, duration: 1.1, ease: 'back.out(1.2)' }, 4 + i * 0.22)
      .to(el, { autoAlpha: 1, duration: 0.05 }, 4 + i * 0.22)
      .to(el, { x: 0, y: 0, rotation: 0, scale: 0.8, duration: 0.7, ease: 'power2.in' }, 6.05 + (1 - i) * 0.12)
      .set(el, { autoAlpha: 0 }, 6.9);
  });
  tl.fromTo(q('.tr__copia'), { scale: 1.22, xPercent: 5 }, { scale: 1.04, xPercent: -1, ease: 'none', duration: 2.4 }, 4);
  q('.tr__coracao').forEach((el, i) => {
    const d = destinos[i % 2];
    const desvio = (i - 2) * 16;
    tl.fromTo(el, { x: () => d.x() + desvio, y: () => fh() * 0.2, scale: 0.3, opacity: 0 }, { y: () => -fh() * (0.38 + (i % 3) * 0.07), x: () => d.x() - desvio, scale: 1, duration: 1.15, ease: 'power1.out' }, 4.75 + i * 0.14)
      .to(el, { opacity: 1, duration: 0.25 }, 4.75 + i * 0.14)
      .to(el, { opacity: 0, duration: 0.35 }, 5.5 + i * 0.14);
  });

  // 3. Os trechos se espalham, viram uma fita e entram no celular
  tl.to(fone, { rotationY: largo ? 12 : 0, rotationZ: 0, duration: 0.9 }, 6.4)
    .to(q('.tr__tela .story'), { autoAlpha: 0, duration: 0.3 }, 6.4)
    .to(q('.tr__anel'), { autoAlpha: 0, duration: 0.4 }, 6.4)
    .fromTo(q('.tr__bruto'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 6.4)
    .fromTo(q('.editor'), { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' }, 6.7);
  const solto = largo
    ? [[0.62, -0.3, -11], [0.95, 0.24, 8], [0.72, 0.02, 14], [1.02, -0.2, -7]].map(([x, y, r]) => [() => x * longe(), y, r])
    : [[-1, -0.32, -12], [1, -0.2, 9], [-1, 0.2, 10], [1, 0.32, -8]].map(([x, y, r]) => [() => x * fw() * 0.62, y, r]);
  const distancias = quadros.map((_, i) => 0.85 + i * 0.54);
  q('.tr__quadro').forEach((el, i) => {
    const [x, y, r] = solto[i];
    const chega = 8.05 + (1.45 * distancias[i]) / distancias.at(-1);
    tl.fromTo(el, { x: 0, y: 0, rotation: 0, scale: 0.7, autoAlpha: 0 }, { x, y: () => y * fh(), rotation: r, scale: 1, duration: 0.75, ease: 'back.out(1.3)' }, 6.75 + i * 0.07)
      .to(el, { autoAlpha: 1, duration: 0.05 }, 6.75 + i * 0.07)
      .to(el, { x: () => distancias[i] * fw(), y: 0, rotation: 0, duration: 0.5 }, 7.55)
      .to(el, { x: 0, ease: 'none', duration: chega - 8.05 }, 8.05)
      .set(el, { autoAlpha: 0 }, chega)
      .fromTo(q('.editor__clipe')[i], { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: 'power2.out' }, chega - 0.12);
  });

  // A linha passa e o vídeo fica pronto
  tl.fromTo(q('.tr__bruto'), { xPercent: 0 }, { xPercent: 101, duration: 1.1, ease: 'none', immediateRender: false }, 8.5)
    .fromTo(q('.editor__pronto'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 9.5)
    .to(fone, { rotationY: 0, duration: 0.8 }, 9.2)
    .to({}, { duration: 0.5 }, 10);
}

export default function TempoReal() {
  const raiz = useRef(null);
  useVideo(raiz);

  useGSAP(
    () => {
      // Abaixo de 17em o texto está ampliado: vale a versão parada, igual ao CSS
      const livre = 'and (min-width: 17em) and (prefers-reduced-motion: no-preference)';
      const mm = gsap.matchMedia();
      mm.add(`(min-aspect-ratio: 1001/1000) ${livre}`, () => animar(raiz.current, true));
      mm.add(`(max-aspect-ratio: 1/1) ${livre}`, () => animar(raiz.current, false));
    },
    { scope: raiz }
  );

  return (
    <section className="tr" ref={raiz} aria-labelledby="tr-titulo">
      <div className="tr__trilho">
        <div className="tr__palco">
          <div className="tr__cena" aria-hidden="true">
            {['Em casa', 'Em outra cidade'].map(lugar => (
              <div className="tr__longe" key={lugar}>
                <div>
                  <img className="tr__copia" src={gravado} alt="" decoding="async" />
                  <TopoStory />
                </div>
                <span>{lugar}</span>
              </div>
            ))}
            {quadros.map(src => <img className="tr__quadro" key={src} src={src} alt="" decoding="async" />)}

            <div className="tr__fone">
              <i className="tr__anel" />
              <div className="tr__tela">
                <div className="tr__video">
                  <video src={video} poster={capa} muted loop playsInline preload="none" tabIndex={-1} />
                  <img className="tr__gravado" src={gravado} alt="" decoding="async" />
                  <i className="tr__bruto" />
                </div>
                <div className="camera">
                  <span className="camera__rec"><i /><b className="camera__tempo">00:00</b></span>
                  <i className="camera__foco" />
                  <span className="camera__disparo"><b /></span>
                </div>
                <div className="story">
                  <TopoStory completo />
                  <div className="story__pe"><span>Enviar mensagem</span><Coracao /></div>
                </div>
                <div className="editor">
                  <span className="editor__pronto">Vídeo editado</span>
                  <div>{quadros.map(src => <img className="editor__clipe" key={src} src={src} alt="" decoding="async" />)}</div>
                </div>
              </div>
            </div>
            {[0, 1, 2, 3, 4].map(i => <Coracao className="tr__coracao" key={i} />)}
          </div>

          <div className="tr__sombra" />
          <h2 className="tr__titulo" id="tr-titulo">Quem não foi também assiste</h2>

          <div className="tr__passos">
            <div className="tr__barras" aria-hidden="true">{passos.map(([t]) => <i key={t}><b /></i>)}</div>
            <ol>
              {passos.map(([titulo, texto]) => (
                <li className="tr__passo" key={titulo}>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

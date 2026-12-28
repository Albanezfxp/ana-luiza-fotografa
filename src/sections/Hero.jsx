import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { prender, saida } from '../lib/prender.js';
import retrato from '../assets/retrato-ana.webp';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const raiz = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.marca__texto', { yPercent: 105, duration: 1.5, ease: 'expo.out' });
        const secao = raiz.current;
        const descer = (classe, y) => [secao.querySelector(classe), [{ transform: 'translateY(0)' }, { transform: `translateY(${y}%)` }]];
        return prender(secao, [descer('.marca', -16), descer('.hero__retrato', 6)], saida);
      });
    },
    { scope: raiz }
  );

  return (
    <section className="hero" ref={raiz}>
      <img className="hero__retrato" src={retrato} width="1200" height="1800" alt="Ana Luiza sorrindo, de blusa preta" fetchPriority="high" />
      <p className="marca">
        <span className="so-leitor">Ana Luiza Videomaker</span>
        <span className="marca__texto" aria-hidden="true">Ana Luiza</span>
      </p>
      <div className="hero__abre">
        <h1>Seu evento no ar enquanto acontece</h1>
        <p>Registro seu evento em tempo real nos Stories e entrego fotos e vídeos editados em até 48h. Atendo João Pessoa e região.</p>
      </div>
    </section>
  );
}

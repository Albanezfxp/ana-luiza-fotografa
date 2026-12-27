import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import retrato from '../assets/retrato-ana.webp';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const raiz = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.marca__texto', { yPercent: 105, duration: 1.5, ease: 'expo.out' });
        const rolagem = { trigger: raiz.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.marca', { yPercent: -16, ease: 'none', scrollTrigger: rolagem });
        gsap.to('.hero__retrato', { yPercent: 6, ease: 'none', scrollTrigger: rolagem });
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
        <p>Cobertura em tempo real nos Stories, fotos e vídeos editados. Tudo gravado com celular, em João Pessoa e região.</p>
      </div>
    </section>
  );
}

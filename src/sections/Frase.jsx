import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const palavras =
  'Stories em tempo real, fotos e vídeos editados para guardar o dia inteiro, do primeiro abraço à última dança.'.split(' ');

export default function Frase() {
  const raiz = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.frase__palavra', {
          opacity: 0.08,
          filter: 'blur(9px)',
          stagger: 0.1,
          scrollTrigger: { trigger: raiz.current, start: 'top 60%', end: 'center 58%', scrub: true }
        });
      });
    },
    { scope: raiz }
  );

  return (
    <section className="frase" ref={raiz}>
      <p>
        {palavras.map((p, i) => (
          <span key={i}><span className="frase__palavra">{p}</span>{' '}</span>
        ))}
      </p>
    </section>
  );
}

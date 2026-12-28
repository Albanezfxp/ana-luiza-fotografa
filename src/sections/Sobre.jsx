import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { prender } from '../lib/prender.js';
import retrato800 from '../assets/sobre/retrato-celular-800.webp';
import retrato1400 from '../assets/sobre/retrato-celular-1400.webp';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export default function Sobre() {
  const raiz = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(raiz);
        const [foto] = q('.sobre__foto');
        const [titulo] = q('h2');

        // A foto se abre de baixo para cima e assenta, uma vez. Quem abre é uma cortina da cor do fundo: clip-path repintaria a foto a cada quadro
        gsap.timeline({ defaults: { duration: 1.8, ease: 'power3.out' }, scrollTrigger: { trigger: foto, start: 'top 90%' } })
          .fromTo(q('.sobre__cortina'), { scaleY: 1 }, { scaleY: 0 })
          .from(q('.sobre__foto img'), { scale: 1.14 }, 0);

        // Depois, só um deslocamento leve com a rolagem
        const soltar = prender(foto, [[q('.sobre__camada')[0], [{ transform: 'translateY(-6%)' }, { transform: 'translateY(0)' }]]]);

        SplitText.create(titulo, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'sobre__linha',
          autoSplit: true,
          onSplit: s => gsap.from(s.lines, { yPercent: 125, duration: 1.4, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: titulo, start: 'top 90%' } })
        });
        // Parágrafos inteiros, sem SplitText: ele põe aria-label, que não vale em <p>
        gsap.from(q('.sobre__texto p'), { y: 24, opacity: 0, duration: 1.4, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: q('.sobre__corpo')[0], start: 'top 90%' } });
        return soltar;
      });
    },
    { scope: raiz }
  );

  return (
    <section className="sobre" id="sobre" ref={raiz} aria-labelledby="sobre-titulo">
      <div className="sobre__foto">
        <div className="sobre__camada">
          <img
            src={retrato1400}
            srcSet={`${retrato800} 800w, ${retrato1400} 1400w`}
            sizes="(max-aspect-ratio: 1/1) 100vw, 50vw"
            width="1400"
            height="1919"
            alt="Ana Luiza de blusa preta, segurando o celular na frente de um dos olhos, com a câmera virada para quem vê"
            loading="lazy"
            decoding="async"
          />
        </div>
        <i className="sobre__cortina" />
      </div>
      <div className="sobre__texto">
        <h2 id="sobre-titulo">Você vive o momento, <br />eu registro</h2>
        <div className="sobre__corpo">
          <p>Sou a Ana Luiza, videomaker e storymaker em João Pessoa. Atendo celebrações, empresas e marcas.</p>
          <p>Cuido das fotos, dos vídeos e dos Stories para você aproveitar com quem veio.</p>
        </div>
      </div>
    </section>
  );
}

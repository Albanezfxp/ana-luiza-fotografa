import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { duvidas } from '../content/e-se.js';
import { whatsappDuvida } from '../content/site.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ESe() {
  const raiz = useRef(null);
  const [virada, setVirada] = useState(-1);

  // Entrada, uma vez: o título sobe e as fotos caem na mesa, uma a uma
  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(raiz);
        gsap.from(q('.ese__titulo > span'), { yPercent: 110, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: q('.ese__titulo')[0], start: 'top 85%' } });
        gsap.from(q('.ese__foto'), {
          y: 180,
          rotation: i => (i % 2 ? 14 : -14),
          opacity: 0,
          duration: 1.3,
          stagger: 0.1,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: q('.ese__mesa')[0], start: 'top 80%' }
        });
      });
    },
    { scope: raiz }
  );

  const virar = (e, i) => {
    setVirada(atual => (atual === i ? -1 : i));
    // Em tela estreita as fotos rolam de lado: a escolhida vai para o centro
    const item = e.currentTarget.closest('li');
    const mesa = item.parentElement;
    if (mesa.scrollWidth > mesa.clientWidth) {
      mesa.scrollTo({
        left: item.offsetLeft - (mesa.clientWidth - item.offsetWidth) / 2,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    }
  };

  return (
    <section className="ese" id="e-se" ref={raiz} aria-labelledby="e-se-titulo" onKeyDown={e => e.key === 'Escape' && setVirada(-1)}>
      <h2 className="ese__titulo" id="e-se-titulo">
        <span>E se</span>
        <span className="so-leitor">: perguntas frequentes</span>
      </h2>

      <ul className="ese__mesa">
        {duvidas.map(({ pergunta, resposta, detalhe, foto, giro, desce }, i) => {
          const aberta = i === virada;
          return (
            <li key={pergunta} data-virada={aberta || undefined} style={{ '--giro': `${giro}deg`, '--desce': `${desce}rem` }}>
              <div className="ese__foto">
                <h3 className="so-leitor" id={`e-se-${i}`}>E se {pergunta}</h3>
                <button type="button" className="ese__virar" aria-labelledby={`e-se-${i}`} aria-expanded={aberta} aria-controls={`e-se-r${i}`} onClick={e => virar(e, i)} />
                <div className="ese__copia">
                  <div className="ese__face" aria-hidden="true">
                    <img src={foto.src} alt="" loading="lazy" decoding="async" />
                    <p>
                      {pergunta}
                      <svg viewBox="0 0 24 24"><path d="M19 8a8 8 0 1 0 1.2 6M20 3v5.5h-5.5" /></svg>
                    </p>
                  </div>
                  <div className="ese__face ese__verso" id={`e-se-r${i}`} aria-hidden={!aberta}>
                    <strong>{resposta}</strong>
                    <p>{detalhe}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="ese__outra">
        <p>E se a dúvida for outra?</p>
        <a className="botao" href={whatsappDuvida} target="_blank" rel="noopener">Perguntar no WhatsApp</a>
      </div>
    </section>
  );
}

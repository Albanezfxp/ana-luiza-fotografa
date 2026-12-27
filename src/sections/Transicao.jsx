// Adaptado de Skiper30 (Parallax_002), de Skiper UI: https://skiper-ui.com
// Autor: @gurvinder-singh02 (https://gxuri.me). A versão gratuita exige atribuição.
import { useEffect, useRef, useState } from 'react';
import { domMin, LazyMotion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import * as m from 'framer-motion/m';
import { fotosTransicao } from '../content/fotos.js';

const COLUNAS = 4;
const POR_COLUNA = 3;
const colunas = Array.from({ length: COLUNAS }, (_, c) =>
  Array.from({ length: POR_COLUNA }, (_, i) => fotosTransicao[(c * POR_COLUNA + i) % fotosTransicao.length])
);

export default function Transicao() {
  const galeria = useRef(null);
  const [altura, setAltura] = useState(0);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: galeria, offset: ['start end', 'end start'] });

  // 1.75 = altura da galeria em telas (175vh) no componente original
  const base = parado ? 0 : altura / 1.75;
  const y1 = useTransform(scrollYProgress, [0, 1], [0, base * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, base * 3.3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, base * 1.25]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, base * 3]);
  // Escurece com uma camada por cima: animar background-color repintaria a seção a cada quadro
  const escuro = useTransform(scrollYProgress, [0.36, 0.6], [0, 1]);

  useEffect(() => {
    const observador = new ResizeObserver(([e]) => setAltura(e.target.offsetHeight));
    observador.observe(galeria.current);
    galeria.current.querySelectorAll('img').forEach(img => img.decode().catch(() => {}));
    return () => observador.disconnect();
  }, []);

  return (
    <LazyMotion features={domMin} strict>
      <m.section
        ref={galeria}
        className={`transicao${parado ? ' transicao--parada' : ''}`}
        aria-label="Bastidores e momentos registrados"
      >
        <m.div className="transicao__escuro" style={{ opacity: escuro }} />
        {[y1, y2, y3, y4].map((y, c) => (
          <m.div key={c} className="transicao__coluna" style={{ y }}>
            {colunas[c].map((f, i) => (
              <figure key={i} data-provisoria={f.provisoria || undefined}>
                <img src={f.src} alt={f.alt} fetchPriority="low" decoding="async" />
              </figure>
            ))}
          </m.div>
        ))}
      </m.section>
    </LazyMotion>
  );
}

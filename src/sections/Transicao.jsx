// Adaptado de Skiper30 (Parallax_002), de Skiper UI: https://skiper-ui.com
// Autor: @gurvinder-singh02 (https://gxuri.me). A versão gratuita exige atribuição.
import { useLayoutEffect, useRef } from 'react';
import { prender } from '../lib/prender.js';
import { fotosTransicao } from '../content/fotos.js';

const COLUNAS = 4;
const POR_COLUNA = 3;
const colunas = Array.from({ length: COLUNAS }, (_, c) =>
  Array.from({ length: POR_COLUNA }, (_, i) => fotosTransicao[(c * POR_COLUNA + i) % fotosTransicao.length])
);
// Quanto cada coluna anda, em múltiplos de --passo (a altura da seção / 1.75, como no componente original)
const ANDA = [2, 3.3, 1.25, 3];

export default function Transicao() {
  const galeria = useRef(null);

  useLayoutEffect(() => {
    const secao = galeria.current;
    const [escuro, ...faixas] = secao.children;
    // Escurece com uma camada por cima: animar background-color repintaria a seção a cada quadro
    const lista = [[escuro, [{ opacity: 0, offset: 0 }, { opacity: 0, offset: 0.36 }, { opacity: 1, offset: 0.6 }, { opacity: 1, offset: 1 }]]];
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      faixas.forEach((faixa, c) =>
        lista.push([faixa, [{ transform: 'translateY(0)' }, { transform: `translateY(calc(var(--passo) * ${ANDA[c]}))` }]])
      );
    }
    secao.querySelectorAll('img').forEach(img => img.decode().catch(() => {}));
    return prender(secao, lista);
  }, []);

  return (
    <section ref={galeria} className="transicao" aria-label="Bastidores e momentos registrados">
      <div className="transicao__escuro" />
      {colunas.map((fotos, c) => (
        <div key={c} className="transicao__coluna">
          {fotos.map((f, i) => (
            <figure key={i}>
              <img src={f.src} alt={f.alt} fetchPriority="low" decoding="async" />
            </figure>
          ))}
        </div>
      ))}
    </section>
  );
}

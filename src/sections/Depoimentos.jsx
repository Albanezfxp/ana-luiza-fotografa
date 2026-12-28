import { useEffect, useRef, useState } from 'react';
import { useEmCena } from '../lib/useEmCena.js';
import lista from '../content/depoimentos.js';
import abraco from '../assets/fotos/casamento-abraco.webp';
import festa from '../assets/videos/gravando-festa.webp';

// Ordem na grade, largura (de 12 colunas) e capa de cada card. `tam` faz a frase ocupar o card.
const capas = [
  { id: 'olhar', colunas: 4, foto: abraco, corte: '50% 35%' },
  { id: 'anos2000', colunas: 5, tom: 'escuro', tam: '13.2cqi' },
  { id: 'amou', colunas: 3, tom: 'claro', tam: '18cqi' },
  { id: 'celular', colunas: 5, foto: festa, corte: '50% 30%' },
  { id: 'elogiados', colunas: 3, tom: 'claro', tam: '16cqi' },
  { id: 'especial', colunas: 4, tom: 'escuro', tam: '14.5cqi' }
];
const cards = capas.flatMap(capa => {
  const d = lista.find(item => item.id === capa.id);
  return d ? [{ ...d, ...capa }] : [];
});

// O print com as frases importantes marcadas. Aparece inteiro ou no `trecho` definido, sempre entre linhas
function Print({ d, visto }) {
  const [topo, base] = d.trecho ?? [0, d.h];
  return (
    <span className="depo__print" style={{ '--r': d.w / (base - topo), '--topo': `${(-topo / d.h) * 100}%` }}>
      <span><span>
        <img src={d.src} width={d.w} height={d.h} alt={`Print da conversa: ${d.texto}`} loading={visto ? 'eager' : 'lazy'} decoding="async" />
        {d.marcas.map(([mx, my, mw, mh], i) => (
          <i
            key={i}
            style={{
              '--i': i,
              left: `${((mx - 10) / d.w) * 100}%`,
              top: `${((my - 9) / d.h) * 100}%`,
              width: `${((mw + 20) / d.w) * 100}%`,
              height: `${((mh + 18) / d.h) * 100}%`
            }}
          />
        ))}
      </span></span>
    </span>
  );
}

// Marca-texto adaptado do Marker Swipe, de SmoothUI (smoothui.dev)
export default function Depoimentos() {
  const grade = useRef(null);
  const visto = useEmCena(grade, { threshold: 0.1 });
  const [aberto, setAberto] = useState(null);

  // Toque fora ou Esc fecha
  useEffect(() => {
    if (aberto === null) return undefined;
    const fechar = e => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest?.('.depo__card')) setAberto(null);
    };
    document.addEventListener('pointerdown', fechar);
    document.addEventListener('keydown', fechar);
    return () => {
      document.removeEventListener('pointerdown', fechar);
      document.removeEventListener('keydown', fechar);
    };
  }, [aberto]);

  return (
    <section className="depo" id="depoimentos" aria-labelledby="depoimentos-titulo">
      <h2 id="depoimentos-titulo">O que dizem meus clientes</h2>
      <ul className="depo__grade" ref={grade} data-visto={visto || undefined}>
        {cards.map((d, i) => {
          const [antes, marcada, depois] = d.frase;
          const ativo = aberto === d.id;
          return (
            <li key={d.id} style={{ '--colunas': d.colunas, '--i': i }}>
              <button
                type="button"
                className="depo__card"
                data-tom={d.tom ?? 'foto'}
                style={{ '--tam': d.tam }}
                data-ativo={ativo || undefined}
                aria-expanded={ativo}
                onPointerEnter={e => e.pointerType === 'mouse' && setAberto(d.id)}
                onPointerLeave={e => e.pointerType === 'mouse' && setAberto(null)}
                onFocus={e => e.currentTarget.matches(':focus-visible') && setAberto(d.id)}
                onBlur={() => setAberto(null)}
                // Com mouse o card já abre ao passar por cima; no toque e no teclado, o segundo acionamento fecha
                onClick={e => setAberto(atual => (atual === d.id && e.nativeEvent.pointerType !== 'mouse' ? null : d.id))}
              >
                {d.foto && <img className="depo__foto" src={d.foto} alt="" loading="lazy" style={{ objectPosition: d.corte }} />}
                <span className="depo__frase">{antes}<mark>{marcada}</mark>{depois}</span>
                <span className="depo__ver" aria-hidden="true">Ver a conversa</span>
                <span className="depo__verso" aria-hidden={!ativo}>
                  <Print d={d} visto={visto} />
                  <span className="depo__pontos" role="list">
                    {d.pontos.map(p => <span key={p} role="listitem">{p}</span>)}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

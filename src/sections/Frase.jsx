import { useLayoutEffect, useRef } from 'react';
import { prender } from '../lib/prender.js';

const palavras =
  'Guardo o seu dia inteiro, do primeiro abraço à última dança.'.split(' ');

// De "topo a 85% da tela" até "base a 55%"
const trecho = { de: 'cover 15vh', ate: 'entry-crossing calc(100% + 45vh)', start: 'top 85%', end: 'bottom 55%' };
const ATRASO = 0.1;
const DURA = 0.5;
const total = ATRASO * (palavras.length - 1) + DURA;

// O foco é uma troca entre três cópias da palavra: muito borrada, pouco borrada e nítida. O borrão é desenhado uma vez só;
// animar filter: blur() refaz o borrão de todas as palavras a cada quadro e satura a placa de vídeo
// Opacidade de cada cópia nos MARCOS da entrada: a soma clareia antes de ficar nítida, como um blur que se desfaz
const MARCOS = [0, 0.13, 0.3, 0.52, 0.88];
const NIVEIS = [
  ['.frase__longe', [0.08, 0.3, 0, 0, 0]],
  ['.frase__perto', [0, 0.12, 0.66, 0.6, 0]],
  ['.frase__foco', [0, 0, 0.08, 0.72, 1]]
];

export default function Frase() {
  const raiz = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const secao = raiz.current.querySelector('p');
    const lista = [...secao.querySelectorAll('.frase__palavra')].flatMap((palavra, i) => {
      const comeca = (i * ATRASO) / total;
      const em = parte => comeca + (parte * DURA) / total;
      return NIVEIS.map(([classe, niveis]) => [
        palavra.querySelector(classe),
        [
          { opacity: niveis[0], offset: 0 },
          ...niveis.map((opacity, m) => ({ opacity, offset: Math.min(1, em(MARCOS[m])) })),
          { opacity: niveis.at(-1), offset: 1 }
        ]
      ]);
    });
    return prender(secao, lista, trecho);
  }, []);

  return (
    <section className="frase" ref={raiz}>
      <p>
        {palavras.map((p, i) => (
          <span key={i}>
            <span className="frase__palavra">
              <span className="frase__foco">{p}</span>
              <span className="frase__longe" aria-hidden="true"><i>{p}</i></span>
              <span className="frase__perto" aria-hidden="true"><i>{p}</i></span>
            </span>{' '}
          </span>
        ))}
      </p>
    </section>
  );
}

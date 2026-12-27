import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useInView } from 'framer-motion';
import { fotosCarrossel } from '../content/fotos.js';

const carregarCarrossel = () => import('../components/FlexCarousel.jsx');
const FlexCarousel = lazy(carregarCarrossel);

const tela = window.matchMedia('(max-width: 760px)');
const ouvirTela = avisar => {
  tela.addEventListener('change', avisar);
  return () => tela.removeEventListener('change', avisar);
};

const temWebgl2 = () => {
  const gl = document.createElement('canvas').getContext('webgl2');
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl);
};

// Monta o carrossel com a página parada no hero, para não disputar com a rolagem da transição
function useCarrosselAdiantado() {
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    const ocioso = window.requestIdleCallback ?? (f => setTimeout(f, 200));
    const cancelar = window.cancelIdleCallback ?? clearTimeout;
    let id;
    const espera = setTimeout(() => {
      id = ocioso(() => carregarCarrossel().then(() => { id = ocioso(() => setPronto(true)); }));
    }, 1600);
    return () => {
      clearTimeout(espera);
      cancelar(id);
    };
  }, []);
  return pronto;
}

export default function Trabalhos() {
  const palco = useRef(null);
  const perto = useInView(palco, { once: true, margin: '60% 0px' });
  const pronto = useCarrosselAdiantado();
  const [webgl] = useState(temWebgl2);
  const celular = useSyncExternalStore(ouvirTela, () => tela.matches);

  if (!fotosCarrossel.length) return null;

  return (
    <section className="trabalhos" id="trabalhos" aria-labelledby="trabalhos-titulo">
      <div className="trabalhos__cab">
        <h2 id="trabalhos-titulo">Fotos</h2>
        <p>Arraste para os lados e toque em uma foto para ampliar.</p>
      </div>
      <div className="trabalhos__palco" ref={palco}>
        {webgl ? (
          (perto || pronto) && (
            <Suspense fallback={null}>
              <FlexCarousel
                items={fotosCarrossel}
                preset="liquid"
                intro="rise"
                cardHeight={celular ? 0.58 : 0.54}
                bend={celular ? 0.14 : 0.2}
                gap={celular ? 8 : 12}
                captureWheel={false}
                label="Fotos feitas pela Ana Luiza"
              />
            </Suspense>
          )
        ) : (
          <ul className="trabalhos__lista" tabIndex={0} aria-label="Fotos feitas pela Ana Luiza">
            {fotosCarrossel.map(f => (
              <li key={f.src}>
                <img src={f.src} alt={f.alt} loading="lazy" />
                <p>{f.title}{f.subtitle && <span>{f.subtitle}</span>}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { rolarAte } from '../lib/useSmoothScroll.js';
import { servicos } from '../content/servicos.js';

const itens = servicos.flatMap(g => g.itens);
const fotos = [...new Map(itens.map(({ foto }) => [foto.src, foto])).values()];

const estreita = window.matchMedia('(max-width: 760px)');
const linhaDeLeitura = () => window.innerHeight * (estreita.matches ? 0.64 : 0.5);
const meio = el => {
  const { top, height } = el.getBoundingClientRect();
  return top + height / 2;
};

export default function Servicos() {
  const raiz = useRef(null);
  const visor = useRef(null);
  const botoes = useRef([]);
  const indo = useRef(false);
  const [atual, setAtual] = useState(0);
  const [foto, setFoto] = useState(itens[0].foto);

  // O nome acende na hora; a foto espera a rolagem assentar
  useEffect(() => {
    const espera = setTimeout(() => setFoto(itens[atual].foto), 90);
    return () => clearTimeout(espera);
  }, [atual]);

  // Só o vídeo do serviço ativo toca, e só com o visor na tela
  useEffect(() => {
    const filme = visor.current.querySelector('[data-ativa] video');
    if (!filme || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const tocar = new IntersectionObserver(leituras =>
      leituras.at(-1).isIntersecting ? filme.play().catch(() => {}) : filme.pause()
    );
    tocar.observe(filme);
    return () => {
      tocar.disconnect();
      filme.pause();
    };
  }, [foto]);

  // O serviço mais perto da linha de leitura fica ativo
  useEffect(() => {
    let centros = [];
    let topo = 0;
    let base = 0;
    let linha = 0;
    // Medir durante a rolagem obriga o navegador a refazer o layout: as posições ficam guardadas até a página mudar de tamanho
    const medir = () => {
      const { top, bottom } = raiz.current.getBoundingClientRect();
      topo = top + window.scrollY - window.innerHeight;
      base = bottom + window.scrollY;
      linha = linhaDeLeitura();
      centros = botoes.current.map(b => meio(b) + window.scrollY);
      aoRolar();
    };
    const aoRolar = () => {
      const y = window.scrollY;
      if (indo.current || y < topo || y > base) return;
      const distancias = centros.map(c => Math.abs(c - y - linha));
      setAtual(distancias.indexOf(Math.min(...distancias)));
    };
    const observador = new ResizeObserver(medir);
    const soltar = () => {
      indo.current = false;
    };
    const passivo = { passive: true };
    window.addEventListener('scroll', aoRolar, passivo);
    window.addEventListener('resize', medir);
    observador.observe(document.body);
    window.addEventListener('wheel', soltar, passivo);
    window.addEventListener('touchmove', soltar, passivo);
    return () => {
      observador.disconnect();
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('resize', medir);
      window.removeEventListener('wheel', soltar);
      window.removeEventListener('touchmove', soltar);
    };
  }, []);

  const levar = i => {
    setAtual(i);
    indo.current = true;
    rolarAte(window.scrollY + meio(botoes.current[i]) - linhaDeLeitura(), () => {
      indo.current = false;
    });
  };

  return (
    <section className="servicos" id="servicos" ref={raiz} aria-labelledby="servicos-titulo">
      <div className="servicos__lado">
        <h2 id="servicos-titulo">Serviços</h2>
        <div className="servicos__palco">
          <div className="servicos__visor" ref={visor} style={{ '--forma': foto.forma }}>
            {fotos.map(f => (
              <div key={f.src} className="servicos__foto" data-ativa={f === foto || undefined} aria-hidden={f !== foto}>
                {f.video ? (
                  <video src={f.video} poster={f.src} aria-label={f.alt} muted loop playsInline preload="none" tabIndex={-1} />
                ) : (
                  <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
                )}
                {/* A entrada em foco: esta cópia borrada, desenhada uma vez, some por cima da nítida */}
                <span className="servicos__nevoa" aria-hidden="true"><img src={f.src} alt="" loading="lazy" decoding="async" /></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="servicos__lista">
        {servicos.map(({ grupo, itens: doGrupo }) => (
          <div key={grupo}>
            <h3>{grupo}</h3>
            <ul>
              {doGrupo.map(item => {
                const i = itens.indexOf(item);
                return (
                  <li key={item.nome}>
                    <button
                      type="button"
                      ref={el => { botoes.current[i] = el; }}
                      aria-current={i === atual || undefined}
                      onClick={() => levar(i)}
                      onFocus={e => e.currentTarget.matches(':focus-visible') && levar(i)}
                      onPointerMove={e => {
                        // Com o mouse, basta passar por cima; a rolagem sozinha não conta
                        if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && !indo.current) setAtual(i);
                      }}
                    >
                      {item.nome}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

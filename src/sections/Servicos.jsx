import { useEffect, useRef, useState } from 'react';
import { rolarAte } from '../lib/useSmoothScroll.js';
import { servicos } from '../content/servicos.js';
import { whatsapp } from '../content/site.js';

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
  const botoes = useRef([]);
  const indo = useRef(false);
  const [atual, setAtual] = useState(0);
  const [foto, setFoto] = useState(itens[0].foto);

  // O nome acende na hora; a foto espera a rolagem assentar
  useEffect(() => {
    const espera = setTimeout(() => setFoto(itens[atual].foto), 90);
    return () => clearTimeout(espera);
  }, [atual]);

  // O serviço mais perto da linha de leitura fica ativo
  useEffect(() => {
    let quadro;
    const seguir = () => {
      const { top, bottom } = raiz.current.getBoundingClientRect();
      if (indo.current || top > window.innerHeight || bottom < 0) return;
      const linha = linhaDeLeitura();
      const distancias = botoes.current.map(b => Math.abs(meio(b) - linha));
      setAtual(distancias.indexOf(Math.min(...distancias)));
    };
    const aoRolar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(seguir);
    };
    const soltar = () => {
      indo.current = false;
    };
    const passivo = { passive: true };
    window.addEventListener('scroll', aoRolar, passivo);
    window.addEventListener('resize', aoRolar);
    window.addEventListener('wheel', soltar, passivo);
    window.addEventListener('touchmove', soltar, passivo);
    aoRolar();
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('resize', aoRolar);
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
        <h2 id="servicos-titulo">O que a Ana grava</h2>
        <div className="servicos__palco">
          <div className="servicos__visor" style={{ '--forma': foto.forma, '--real': foto.real, '--x': foto.foco[0], '--y': foto.foco[1] }}>
            {fotos.map(f => (
              <img key={f.src} src={f.src} alt={f.alt} loading="lazy" data-ativa={f === foto || undefined} aria-hidden={f !== foto} />
            ))}
            {foto.provisoria && <span className="servicos__provisoria">Provisória</span>}
            <i className="servicos__foco"><b key={foto.src} /></i>
          </div>
        </div>
        <div className="servicos__pe">
          <a className="botao" href={whatsapp} target="_blank" rel="noopener">Pedir orçamento</a>
          <p>Contrate um só ou combine vários. O valor depende do que você precisa.</p>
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

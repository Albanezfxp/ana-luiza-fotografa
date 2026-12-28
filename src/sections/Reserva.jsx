import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import StayPicker, { hoje } from '../components/StayPicker.jsx';
import { prender } from '../lib/prender.js';
import { rolarAte } from '../lib/useSmoothScroll.js';
import { passos, tipos } from '../content/reserva.js';
import { whatsappReserva } from '../content/site.js';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const calmo = window.matchMedia('(prefers-reduced-motion: reduce)');
const empilhada = window.matchMedia('(max-width: 760px)');

// Uma animação por vez mexe em números (a: abre, h: mouse por cima, z: entrada, t: há alguma aberta) e pintar() escreve só o
// estilo final em cada elemento. Animar variáveis CSS custa caro: o navegador refaz todos os calc() da faixa a cada quadro.
// A foto tem um só tamanho, o da faixa aberta; fechada, encolhe até caber na faixa: nela, só transform muda
function criarFaixas(raiz) {
  const lista = raiz.querySelector('.reserva__faixas');
  const [sonda] = lista.getElementsByClassName('reserva__sonda');
  const faixas = [...lista.querySelectorAll('.reserva__faixa')].map((el, i) => ({
    ...tipos[i],
    el,
    img: el.querySelector('.reserva__lente img'),
    veu: el.querySelector('.reserva__veu'),
    sombra: el.querySelector('.reserva__sombra'),
    estado: { a: 0, h: 0, z: 0 },
    escrito: {}
  }));
  const geral = { t: 0 };
  let vertical = false;
  let medida = { igual: 0, fechada: 0, cheia: 0 };

  // Só escreve o que mudou
  const escrever = (faixa, nome, el, prop, valor) => {
    if (faixa.escrito[nome] === valor) return;
    faixa.escrito[nome] = valor;
    el.style[prop] = valor;
  };

  const pintar = faixa => {
    const { a, h, z } = faixa.estado;
    const { t } = geral;
    const { igual, fechada, cheia } = medida;
    const k = 1 - a;
    const { s, ax, ay, fx, fy } = faixa.corte;
    if (vertical) escrever(faixa, 'lado', faixa.el, 'height', `${fechada + (cheia - fechada) * a}px`);
    else escrever(faixa, 'lado', faixa.el, 'width', `${igual * (1 - t) + fechada * t + (cheia - fechada) * a}px`);
    escrever(faixa, 'foto', faixa.img, 'transform', `translate3d(${fx * k + ax * a}px, ${fy * k + ay * a}px, 0) scale(${(s * k + a) * (1 + 0.05 * h + z)})`);
    escrever(faixa, 'veu', faixa.veu, 'opacity', String(Math.max(0, 0.42 * (t - a) * (1 - h))));
    escrever(faixa, 'sombra', faixa.sombra, 'opacity', String(vertical ? 0.75 + 0.25 * a : 1));
  };
  const pintarTudo = () => faixas.forEach(pintar);

  const medir = () => {
    vertical = empilhada.matches;
    const margem = vertical ? 1 : 1.1; // sobra para o deslocamento da rolagem
    const total = lista.clientWidth;
    const cheia = vertical ? sonda.offsetHeight : sonda.offsetWidth;
    const alto = lista.clientHeight;
    medida = { cheia, igual: (total - 40) / 6, fechada: vertical ? 80 : (total - 40 - cheia) / 5 };
    const aberta = vertical ? [total, cheia] : [cheia, alto];
    const fechada = vertical ? [total, 80] : [medida.igual, alto];
    const limitar = (v, max) => Math.max(-max, Math.min(max, v));

    faixas.forEach(faixa => {
      const { foto, foco, el, img } = faixa;
      const r = foto.w / foto.h;
      const larguraPara = ([w, h]) => Math.max(w, h * margem * r);
      const L = larguraPara(aberta);
      const caixa = ([w, h], largura) => {
        const altura = largura / r;
        const sobraY = Math.max(0, (altura - h * margem) / 2);
        return [limitar((0.5 - foco[0] / 100) * largura, (largura - w) / 2), limitar((0.5 - foco[1] / 100) * altura, sobraY)];
      };
      const lf = larguraPara(fechada);
      const [ax, ay] = caixa(aberta, L);
      const [fx, fy] = caixa(fechada, lf);
      faixa.corte = { s: lf / L, ax, ay, fx, fy };
      faixa.escrito = {};
      Object.assign(img.style, { width: `${L}px`, height: `${L / r}px`, margin: `${L / r / -2}px 0 0 ${L / -2}px` });
      // A outra direção volta para o CSS quando a tela muda de formato
      el.style[vertical ? 'width' : 'height'] = '';
    });
    pintarTudo();
  };

  return { faixas, geral, medir, pintar, pintarTudo };
}

const semDatas = { inicio: '', fim: '' };

export default function Reserva() {
  const raiz = useRef(null);
  const cena = useRef(null);
  const [aberta, setAberta] = useState(-1);
  const [datas, setDatas] = useState(semDatas);
  const [semData, setSemData] = useState(false);
  const [cidade, setCidade] = useState('');

  const minimo = hoje();
  const tipo = tipos[aberta]?.nome;

  useLayoutEffect(() => {
    const el = raiz.current;
    const lista = el.querySelector('.reserva__faixas');
    cena.current = criarFaixas(el);
    const { medir } = cena.current;
    medir();
    let largura = lista.clientWidth;
    let altura = window.innerHeight;
    // No celular a altura muda ao abrir: só a largura ou a janela pedem nova conta
    const observador = new ResizeObserver(() => {
      if (lista.clientWidth === largura && window.innerHeight === altura) return;
      largura = lista.clientWidth;
      altura = window.innerHeight;
      medir();
    });
    observador.observe(lista);
    return () => observador.disconnect();
  }, []);

  // Entrada, uma vez, e deslocamento leve das fotos com a rolagem
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(raiz);
        const [palco] = q('.reserva__palco');
        const [titulo] = q('h2');

        SplitText.create(titulo, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'reserva__linha',
          autoSplit: true,
          onSplit: s => gsap.from(s.lines, { yPercent: 125, duration: 1.4, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: titulo, start: 'top 90%' } })
        });
        gsap.from(q('.reserva__passos li'), { y: 24, opacity: 0, duration: 1.4, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: q('.reserva__passos')[0], start: 'top 92%' } });

        // As faixas sobem em sequência e a foto assenta dentro de cada uma
        const { faixas, pintarTudo } = cena.current;
        gsap.timeline({ defaults: { ease: 'expo.out', stagger: 0.09 }, onUpdate: pintarTudo, scrollTrigger: { trigger: palco, start: 'top 82%' } })
          .from(q('.reserva__faixa'), { y: () => Math.min(palco.offsetHeight * 0.35, 200), opacity: 0, duration: 1.6, clearProps: 'transform,opacity' }, 0)
          .fromTo(faixas.map(f => f.estado), { z: 0.24 }, { z: 0, duration: 2 }, 0)
          .from(q('.reserva__nome span'), { opacity: 0, x: -14, duration: 1, clearProps: 'transform,opacity' }, 0.45);
      });
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 761px)', () => {
        const q = gsap.utils.selector(raiz);
        return prender(q('.reserva__palco')[0], q('.reserva__lente').map(lente => [lente, [{ transform: 'translateY(-4.5%)' }, { transform: 'translateY(4.5%)' }]]));
      });
    },
    { scope: raiz }
  );

  // Abre a faixa escolhida. Todas usam a mesma curva: a soma das larguras não muda, nem se a troca for interrompida
  useGSAP(
    () => {
      if (aberta < 0) return;
      const { faixas, geral, pintarTudo } = cena.current;
      const duration = calmo.matches ? 0 : 1.15;
      const curva = { duration, ease: 'expo.inOut', overwrite: 'auto' };
      const primeira = geral.t < 1;

      faixas.forEach(({ el, estado }, i) => {
        const f = gsap.utils.selector(el);
        const abre = i === aberta;
        gsap.to(estado, { ...curva, a: abre ? 1 : 0, h: 0 });
        gsap.to(f('.reserva__nome'), { autoAlpha: abre ? 0 : 1, duration: duration * (abre ? 0.25 : 0.5), delay: abre ? 0 : duration * 0.5, overwrite: 'auto' });

        const dados = f('.reserva__dados');
        const partes = f('.reserva__dados > h3 > span, .reserva__campos > *');
        gsap.killTweensOf([...dados, ...partes]);
        if (!abre) {
          gsap.to(dados, { autoAlpha: 0, duration: duration * 0.25 });
          return;
        }
        const [titulo, ...campos] = partes;
        gsap.set(dados, { autoAlpha: 1 });
        gsap.fromTo(titulo, { yPercent: 115 }, { yPercent: 0, duration: duration * 0.95, delay: duration * 0.42, ease: 'expo.out' });
        gsap.fromTo(campos, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: duration * 0.8, delay: duration * 0.55, stagger: duration * 0.07, ease: 'power3.out' });
      });
      // Por último: quando esta anda, as faixas já andaram, e uma pintura por quadro serve a todas
      gsap.to(geral, { ...curva, t: 1, onUpdate: pintarTudo, onComplete: () => primeira && empilhada.matches && ScrollTrigger.refresh() });
    },
    { dependencies: [aberta], scope: raiz }
  );

  const { contextSafe } = useGSAP({ scope: raiz });
  const passar = contextSafe((e, i, valor) => {
    if (e.pointerType !== 'mouse' || calmo.matches) return;
    const faixa = cena.current.faixas[i];
    gsap.to(faixa.estado, { h: valor, duration: 0.9, ease: 'power3.out', overwrite: 'auto', onUpdate: () => cena.current.pintar(faixa) });
  });

  const escolher = i => {
    // No celular, a faixa de cima fecha e empurra a escolhida: a página acompanha
    if (empilhada.matches) {
      const lista = raiz.current.querySelector('.reserva__faixas');
      const faixas = [...lista.children].filter(el => el.matches('.reserva__faixa'));
      const passo = faixas.at(-1).offsetTop - faixas.at(-2).offsetTop;
      const fechada = aberta === faixas.length - 2 ? faixas.at(-1).offsetHeight + 8 : passo;
      const topo = lista.getBoundingClientRect().top + fechada * i;
      rolarAte(window.scrollY + topo - window.innerHeight * 0.14, () => {});
    }
    setAberta(i);
  };

  const mudarDatas = escolha => {
    setDatas(escolha);
    setSemData(false);
  };

  return (
    <section className="reserva" id="reserva" ref={raiz} aria-labelledby="reserva-titulo">
      <h2 id="reserva-titulo">Como reservar</h2>
      <ol className="reserva__passos">
        {passos.map(([titulo, texto]) => (
          <li key={titulo}>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </li>
        ))}
      </ol>

      <div className="reserva__palco">
        <fieldset className="reserva__faixas">
          <legend className="so-leitor">Tipo de evento</legend>
          <i className="reserva__sonda" aria-hidden="true" />
          {tipos.map(({ nome, foto }, i) => (
            <div
              className="reserva__faixa"
              key={nome}
              data-aberta={i === aberta || undefined}
              onPointerEnter={e => passar(e, i, 1)}
              onPointerLeave={e => passar(e, i, 0)}
            >
              <div className="reserva__lente">
                <img src={foto.src} srcSet={foto.srcSet} sizes="(max-width: 760px) 100vw, 740px" width={foto.w} height={foto.h} alt={foto.alt} loading="lazy" decoding="async" />
              </div>
              <i className="reserva__veu" />
              <i className="reserva__sombra" />
              <label className="reserva__escolha">
                <input type="radio" name="reserva-tipo" checked={i === aberta} onChange={() => escolher(i)} />
                <span className="reserva__nome"><span>{nome}</span></span>
              </label>
              <div className="reserva__dados">
                <h3 aria-hidden="true"><span>{nome}</span></h3>
                <div className="reserva__campos">
                  <StayPicker inicio={datas.inicio} fim={datas.fim} minimo={minimo} onChange={mudarDatas} />
                  <label className="reserva__campo">
                    Cidade
                    <input type="text" placeholder="João Pessoa" autoComplete="address-level2" maxLength={60} value={cidade} onChange={e => setCidade(e.target.value)} />
                  </label>
                  <label className="reserva__marcar">
                    <input
                      type="checkbox"
                      checked={semData}
                      onChange={e => {
                        setSemData(e.target.checked);
                        if (e.target.checked) setDatas(semDatas);
                      }}
                    />
                    Ainda não sei a data
                  </label>
                </div>
              </div>
            </div>
          ))}
        </fieldset>
      </div>

      <div className="reserva__pe">
        <a className="botao" href={whatsappReserva({ tipo, ...datas, semData, cidade: cidade.trim() })} target="_blank" rel="noopener">Pedir orçamento no WhatsApp</a>
        {/* Some sem tirar o espaço: a página não pula ao escolher */}
        <p data-fora={aberta >= 0 || undefined}>Toque em uma foto para escolher o evento.</p>
      </div>
    </section>
  );
}

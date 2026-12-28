/**
 * Adaptado de Stay Picker, de Kokonut UI (licença MIT)
 * Autor: @dorianbaffier, https://kokonutui.com
 *
 * Mudanças: dias de evento no lugar de noites, sem preço nem disponibilidade; um dia ou vários;
 * pt-BR, semana a partir de domingo, dias passados bloqueados; abre em janela; CSS puro e GSAP.
 */
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import './StayPicker.css';

gsap.registerPlugin(useGSAP);

const DIA_MS = 86_400_000;
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const SETAS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

// Dias desde 1970: o período pode atravessar meses
const diaDe = (a, m, d) => Date.UTC(a, m, d) / DIA_MS;
const deIso = iso => (iso ? Date.parse(iso) / DIA_MS : null);
const paraIso = dia => new Date(dia * DIA_MS).toISOString().slice(0, 10);
const partes = dia => {
  const d = new Date(dia * DIA_MS);
  return { a: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() };
};

export const hoje = () => {
  const d = new Date();
  return paraIso(diaDe(d.getFullYear(), d.getMonth(), d.getDate()));
};

const ordinal = d => (d === 1 ? '1º' : d); // no Brasil, o primeiro dia do mês é ordinal

/** "14 de março de 2027", "14 a 16 de março de 2027" ou "30 de março a 2 de abril de 2027" */
export function periodoPorExtenso(inicio, fim) {
  const i = partes(deIso(inicio));
  if (!fim) return `${ordinal(i.d)} de ${MESES[i.m]} de ${i.a}`;
  const f = partes(deIso(fim));
  const comeco = i.a !== f.a ? `${ordinal(i.d)} de ${MESES[i.m]} de ${i.a}` : i.m !== f.m ? `${ordinal(i.d)} de ${MESES[i.m]}` : ordinal(i.d);
  return `${comeco} a ${ordinal(f.d)} de ${MESES[f.m]} de ${f.a}`;
}

// Cada linha da faixa é um recorte de uma barra inteira; só as pontas do período são redondas
function recorte({ de, ate, pontaE, pontaD }) {
  const e = pontaE ? '99px' : '0px';
  const d = pontaD ? '99px' : '0px';
  return `inset(0% ${100 - ((ate + 1) / 7) * 100}% 0% ${(de / 7) * 100}% round ${e} ${d} ${d} ${e})`;
}

function trechosDe(inicio, fim, primeiro, total, vazios) {
  if (inicio === null || fim === null) return [];
  const a = Math.max(inicio, primeiro);
  const b = Math.min(fim, primeiro + total - 1);
  const ia = a - primeiro + vazios;
  const ib = b - primeiro + vazios;
  const trechos = [];
  for (let linha = Math.floor(ia / 7); a <= b && linha <= Math.floor(ib / 7); linha++) {
    const de = Math.max(ia, linha * 7);
    const ate = Math.min(ib, linha * 7 + 6);
    trechos.push({ linha, de: de % 7, ate: ate % 7, pontaE: de === ia && a === inicio, pontaD: ate === ib && b === fim });
  }
  return trechos;
}

// O preenchimento corre do primeiro ao último dia como um só movimento, seja qual for o número de linhas
function corridaDe(trechos) {
  const celulas = trechos.map(t => t.ate - t.de + 1);
  const soma = celulas.reduce((s, n) => s + n, 0);
  const total = trechos.length ? Math.min(Math.max(soma * 0.07, 0.32), 0.7) : 0;
  const em = parte => total * (1 - Math.cbrt(1 - parte));
  let antes = 0;
  const passos = celulas.map(n => {
    const de = em(antes / soma);
    antes += n;
    return { atraso: de, duracao: em(antes / soma) - de };
  });
  return { total, passos };
}

const Seta = ({ d }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

function Calendario({ inicio: inicioIso, fim: fimIso, minimo: minimoIso, calmo, aoConfirmar }) {
  const minimo = deIso(minimoIso);
  const [inicio, setInicio] = useState(() => deIso(inicioIso));
  const [fim, setFim] = useState(() => deIso(fimIso));
  const [alvo, setAlvo] = useState(null); // dia sob o ponteiro enquanto o período está aberto
  const [varios, setVarios] = useState(Boolean(fimIso));
  const [confirmado, setConfirmado] = useState(false);
  const [direcao, setDirecao] = useState(0);
  const [visao, setVisao] = useState(() => {
    const { a, m } = partes(deIso(inicioIso) ?? minimo);
    return { a, m };
  });
  const raiz = useRef(null);
  const arrastando = useRef(false);
  const espera = useRef(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);

  const primeiro = diaDe(visao.a, visao.m, 1);
  const total = diaDe(visao.a, visao.m + 1, 1) - primeiro;
  const vazios = new Date(primeiro * DIA_MS).getUTCDay();
  const dias = Array.from({ length: total }, (_, i) => primeiro + i);

  const ultimo = fim ?? (inicio !== null && alvo > inicio ? alvo : null);
  const trechos = trechosDe(inicio, ultimo, primeiro, total, vazios);
  const corrida = corridaDe(trechos);
  const noMes = d => d >= primeiro && d < primeiro + total;
  const diaDoTab = inicio !== null && noMes(inicio) ? inicio : Math.max(primeiro, minimo);

  const virar = delta => {
    setDirecao(delta);
    setVisao(({ a, m }) => ({ a: a + Math.floor((m + delta) / 12), m: (m + delta + 12) % 12 }));
  };

  const comecar = dia => {
    setInicio(dia);
    setFim(null);
    setAlvo(null);
  };
  const fechaPeriodo = dia => inicio !== null && fim === null && dia > inicio;
  const terminar = dia => {
    setFim(dia);
    setAlvo(null);
    setVarios(true);
  };
  const escolher = dia => (varios && fechaPeriodo(dia) ? terminar(dia) : comecar(dia));

  const diaEm = e => {
    const dia = Number(document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-dia]')?.dataset.dia);
    return dia >= minimo ? dia : null;
  };
  const aoApertar = e => {
    const dia = e.button === 0 ? diaEm(e) : null;
    if (dia === null || confirmado) return;
    arrastando.current = true;
    if (!(varios && fechaPeriodo(dia))) comecar(dia);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const aoMover = e => {
    if (!(arrastando.current || varios) || inicio === null || fim !== null) return;
    const dia = diaEm(e);
    if (dia !== null) setAlvo(dia);
  };
  const aoSoltar = e => {
    if (!arrastando.current) return;
    arrastando.current = false;
    const dia = diaEm(e);
    if (dia !== null && fechaPeriodo(dia)) terminar(dia);
    else setAlvo(null);
  };

  const aoTeclar = (e, dia) => {
    if (!(e.key in SETAS)) return;
    e.preventDefault();
    const novo = Math.max(minimo, dia + SETAS[e.key]);
    if (!noMes(novo)) virar(novo < primeiro ? -1 : 1);
    if (varios && inicio !== null && fim === null) setAlvo(novo);
    requestAnimationFrame(() => raiz.current?.querySelector(`[data-dia="${novo}"]`)?.focus());
  };

  const confirmar = () => {
    if (inicio === null || confirmado) return;
    setConfirmado(true);
    const escolha = { inicio: paraIso(inicio), fim: fim === null ? '' : paraIso(fim) };
    espera.current = setTimeout(() => aoConfirmar(escolha), calmo ? 0 : corrida.total * 1000 + 260);
  };

  let resumo = varios ? 'Toque no primeiro dia' : 'Toque no dia do evento';
  if (inicio !== null) {
    resumo = periodoPorExtenso(paraIso(inicio), ultimo === null ? '' : paraIso(ultimo));
    if (ultimo !== null) resumo += `, ${ultimo - inicio + 1} dias`;
    else if (varios) resumo = `De ${resumo} até…`;
  }

  return (
    <div className="stay__corpo" ref={raiz} data-confirmado={confirmado || undefined}>
      <div className="stay__modos" role="group" aria-label="Duração do evento">
        {[[false, 'Um dia'], [true, 'Mais de um dia']].map(([valor, texto]) => (
          <button
            type="button"
            key={texto}
            aria-pressed={varios === valor}
            onClick={() => {
              setVarios(valor);
              setAlvo(null);
              if (!valor) setFim(null);
            }}
          >
            {texto}
          </button>
        ))}
      </div>

      <div className="stay__mes">
        <h3 id="stay-titulo" aria-live="polite">
          <span key={primeiro} style={{ '--dir': direcao }}>{MESES[visao.m]} de {visao.a}</span>
        </h3>
        <button type="button" aria-label="Mês anterior" disabled={primeiro <= minimo} onClick={() => virar(-1)}><Seta d="M15 5l-7 7 7 7" /></button>
        <button type="button" aria-label="Próximo mês" onClick={() => virar(1)}><Seta d="M9 5l7 7-7 7" /></button>
      </div>

      <div className="stay__semana" aria-hidden="true">{SEMANA.map(d => <span key={d}>{d}</span>)}</div>

      <div
        className="stay__grade"
        key={primeiro}
        style={{ '--dir': direcao, '--linhas': Math.ceil((vazios + total) / 7) }}
        onPointerDown={aoApertar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerLeave={() => !arrastando.current && setAlvo(null)}
        onPointerCancel={() => {
          arrastando.current = false;
          setAlvo(null);
        }}
      >
        {trechos.map(t => (
          <i key={t.linha} className="stay__faixa" style={{ '--linha': t.linha, '--de': recorte({ ...t, ate: t.de, pontaE: true, pontaD: true }), clipPath: recorte(t) }} />
        ))}
        {confirmado && trechos.map((t, i) => (
          <i
            key={`c${t.linha}`}
            className="stay__faixa stay__faixa--cheia"
            style={{ '--linha': t.linha, '--de': recorte({ ...t, ate: t.de, pontaE: true, pontaD: true }), clipPath: recorte(t), animationDelay: `${corrida.passos[i].atraso}s`, animationDuration: `${corrida.passos[i].duracao}s` }}
          />
        ))}
        {dias.map((dia, i) => {
          const passado = dia < minimo;
          return (
            <button
              type="button"
              key={dia}
              data-dia={dia}
              data-ponta={dia === inicio || dia === fim || undefined}
              data-alvo={(fim === null && dia === ultimo) || undefined}
              data-hoje={dia === minimo || undefined}
              aria-label={`${i + 1} de ${MESES[visao.m]} de ${visao.a}`}
              aria-pressed={inicio !== null && dia >= inicio && dia <= (fim ?? inicio)}
              disabled={passado}
              tabIndex={dia === diaDoTab ? 0 : -1}
              style={{ gridColumn: ((i + vazios) % 7) + 1, gridRow: Math.floor((i + vazios) / 7) + 1 }}
              onClick={e => e.detail === 0 && !confirmado && escolher(dia)} // o ponteiro é da grade; aqui, só teclado e leitor de tela
              onKeyDown={e => aoTeclar(e, dia)}
            >
              <span>{i + 1}</span>
            </button>
          );
        })}
      </div>

      <div className="stay__pe">
        <p className="stay__resumo" role="status">{resumo}</p>
        <button type="button" className="stay__usar" aria-disabled={inicio === null} onClick={confirmar}>
          {fim === null ? 'Usar data' : 'Usar datas'}
        </button>
      </div>
      <p className="stay__nota">Confirmo a disponibilidade na conversa.</p>
    </div>
  );
}

/**
 * Campo de data que abre o calendário.
 * inicio, fim: 'AAAA-MM-DD' ou ''. fim vazio quer dizer um dia só.
 * onChange({ inicio, fim }): chamado só quando a pessoa confirma.
 */
export default function StayPicker({ inicio = '', fim = '', onChange, minimo = hoje(), rotulo = 'Data', vazio = 'Escolher', className = '' }) {
  const campo = useRef(null);
  const janela = useRef(null);
  const [aberto, setAberto] = useState(false);
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { contextSafe } = useGSAP({ scope: janela });

  useGSAP(
    () => {
      if (!aberto) return;
      const el = janela.current;
      el.showModal();
      const folha = window.matchMedia('(max-width: 760px)').matches;
      if (folha) {
        el.style.left = el.style.top = '';
      } else {
        // Abaixo do campo, se couber; senão, acima; no limite, dentro da tela
        const c = campo.current.getBoundingClientRect();
        const { offsetWidth: w, offsetHeight: h } = el;
        const topo = [c.bottom + 8, c.top - h - 8].find(y => y >= 16 && y + h <= window.innerHeight - 16);
        el.style.left = `${Math.max(16, Math.min(c.left, window.innerWidth - w - 16))}px`;
        el.style.top = `${topo ?? Math.max(16, Math.min(c.bottom + 8, window.innerHeight - h - 16))}px`;
      }
      el.dataset.visivel = '';
      if (!calmo) gsap.fromTo(el, folha ? { yPercent: 100 } : { y: 18, scale: 0.97, opacity: 0 }, { yPercent: 0, y: 0, scale: 1, opacity: 1, duration: folha ? 0.6 : 0.5, ease: 'expo.out' });
    },
    { dependencies: [aberto] }
  );

  // A página não rola por trás da janela
  useEffect(() => {
    const el = janela.current;
    const segurar = e => {
      e.stopPropagation();
      if (el.scrollHeight <= el.clientHeight || e.target === el) e.preventDefault();
    };
    el.addEventListener('wheel', segurar, { passive: false });
    el.addEventListener('touchmove', segurar, { passive: false });
    return () => {
      el.removeEventListener('wheel', segurar);
      el.removeEventListener('touchmove', segurar);
    };
  }, []);

  const fechar = contextSafe(() => {
    const el = janela.current;
    delete el.dataset.visivel;
    const concluir = () => {
      el.close();
      gsap.set(el, { clearProps: 'transform,opacity' });
      setAberto(false);
    };
    if (calmo) return concluir();
    const folha = window.matchMedia('(max-width: 760px)').matches;
    return gsap.to(el, { ...(folha ? { yPercent: 100 } : { y: 10, opacity: 0 }), duration: 0.28, ease: 'power2.in', overwrite: true, onComplete: concluir });
  });

  const curta = iso => iso.split('-').reverse().join('/');
  const texto = inicio ? (fim ? `${curta(inicio).slice(0, inicio.slice(0, 4) === fim.slice(0, 4) ? 5 : 10)} a ${curta(fim)}` : curta(inicio)) : vazio;

  return (
    <div className={`stay ${className}`}>
      <span aria-hidden="true">{rotulo}</span>
      <button type="button" ref={campo} className="stay__campo" aria-haspopup="dialog" aria-label={`${rotulo}: ${inicio ? periodoPorExtenso(inicio, fim) : vazio}`} data-vazio={!inicio || undefined} onClick={() => setAberto(true)}>
        {texto}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4" /></svg>
      </button>
      <dialog
        ref={janela}
        className="stay__janela"
        aria-label="Escolher a data do evento"
        onCancel={e => {
          e.preventDefault();
          fechar();
        }}
        onPointerDown={e => e.target === e.currentTarget && fechar()}
      >
        {aberto && (
          <Calendario
            inicio={inicio}
            fim={fim}
            minimo={minimo}
            calmo={calmo}
            aoConfirmar={escolha => {
              onChange(escolha);
              fechar();
            }}
          />
        )}
      </dialog>
    </div>
  );
}

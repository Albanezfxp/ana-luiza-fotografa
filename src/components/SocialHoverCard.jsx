// Adaptado de Social Hover Card, de SmoothUI (https://smoothui.dev). Alterado: CSS puro, textos em pt-BR, gatilho em link,
// "Seguir" abre o perfil em vez de simular o estado, e a entrada é uma transição de CSS.
import { useEffect, useRef, useState } from 'react';
import './SocialHoverCard.css';

const ABRE_MS = 350;
const FECHA_MS = 150;

const temMouse = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export default function SocialHoverCard({ perfil, children }) {
  const raiz = useRef(null);
  const gatilho = useRef(null);
  const espera = useRef(0);
  const [aberto, setAberto] = useState(false);
  const link = { href: perfil.url, target: '_blank', rel: 'noopener' };

  const mudar = (valor, atraso = 0) => {
    clearTimeout(espera.current);
    if (atraso) espera.current = setTimeout(() => setAberto(valor), atraso);
    else setAberto(valor);
  };

  useEffect(() => () => clearTimeout(espera.current), []);

  useEffect(() => {
    if (!aberto) return undefined;
    const fora = e => !raiz.current?.contains(e.target) && setAberto(false);
    const esc = e => {
      if (e.key !== 'Escape') return;
      if (raiz.current?.contains(document.activeElement)) gatilho.current?.focus();
      setAberto(false);
    };
    document.addEventListener('pointerdown', fora);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', fora);
      document.removeEventListener('keydown', esc);
    };
  }, [aberto]);

  // No toque, o primeiro toque abre o cartão; com mouse ou teclado, o link leva ao perfil
  const aoClicar = e => {
    if (temMouse() || e.detail === 0) return;
    e.preventDefault();
    mudar(!aberto);
  };

  return (
    <div
      className="social-card"
      ref={raiz}
      onPointerEnter={e => e.pointerType === 'mouse' && mudar(true, ABRE_MS)}
      onPointerLeave={e => e.pointerType === 'mouse' && mudar(false, FECHA_MS)}
      onBlur={e => e.relatedTarget && !raiz.current.contains(e.relatedTarget) && mudar(false)}
    >
      <a
        {...link}
        className="social-card__gatilho"
        ref={gatilho}
        aria-expanded={aberto}
        onClick={aoClicar}
        onFocus={e => e.currentTarget.matches(':focus-visible') && mudar(true)}
      >
        {children}
      </a>
      {/* Sempre no HTML e invisível: visibility tira da tela, do teclado e do leitor de tela */}
      <div className="social-card__cartao" role="group" aria-label={`Perfil de ${perfil.nome} no Instagram`} data-aberto={aberto || undefined}>
        <img className="social-card__capa" src={perfil.capa} alt="" decoding="async" fetchPriority="low" />
        <div className="social-card__corpo">
          <div className="social-card__quem">
            <img src={perfil.avatar} width="48" height="48" alt="" />
            <p>
              <strong>{perfil.nome}</strong>
              <span>@{perfil.usuario}</span>
            </p>
          </div>
          <p className="social-card__bio">{perfil.bio}</p>
          <ul className="social-card__dados">
            {perfil.dados.map(({ valor, rotulo }) => (
              <li key={rotulo}>
                <strong>{valor}</strong> {rotulo}
              </li>
            ))}
          </ul>
          <a {...link} className="social-card__seguir">Seguir no Instagram</a>
        </div>
      </div>
    </div>
  );
}

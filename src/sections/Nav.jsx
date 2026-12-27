import { useLayoutEffect, useRef } from 'react';
import { instagram, whatsapp } from '../content/site.js';
import SocialHoverCard from '../components/SocialHoverCard.jsx';
import avatar from '../assets/miniaturas/avatar.webp';
import capa from '../assets/miniaturas/gravando-festa-luzes.webp';

const perfil = {
  nome: 'Ana Luiza Videomaker',
  usuario: 'analuiza_videomaker',
  url: instagram,
  avatar,
  capa,
  bio: 'Cobertura em tempo real nos Stories, fotos e vídeos editados. Tudo gravado com celular.',
  dados: [
    { valor: '+40', rotulo: 'eventos' },
    { valor: '24h a 48h', rotulo: 'para entrega' }
  ]
};

export default function Nav() {
  const cabecalho = useRef(null);

  // Entrada do PillNav, de React Bits (https://reactbits.dev), no cabeçalho inteiro: topo e pílula se desenrolam
  // e os itens entram em sequência, da esquerda para a direita
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const [topo, pilula] = cabecalho.current.children;
    const [perfilInstagram, cidade] = topo.children;
    const desenrolar = (barra, raio) =>
      barra.animate(
        [
          { clipPath: `inset(0 ${Math.max(0, barra.offsetWidth - barra.offsetHeight)}px 0 0 round ${raio})` },
          { clipPath: `inset(0 0 0 0 round ${raio})` }
        ],
        { duration: 760, delay: 90, easing, fill: 'backwards' }
      );
    const itens = [perfilInstagram, ...pilula.querySelectorAll('a'), cidade].filter(item => item.getClientRects().length);
    const animacoes = [
      desenrolar(topo, '0px'),
      desenrolar(pilula, '12px'),
      ...itens.map((item, i) =>
        item.animate(
          [{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'translateX(0)' }],
          { duration: 560, delay: 200 + i * 50, easing, fill: 'backwards' }
        )
      )
    ];
    return () => animacoes.forEach(a => a.cancel());
  }, []);

  return (
    <header ref={cabecalho}>
      <div className="topo">
        <SocialHoverCard perfil={perfil}>Instagram</SocialHoverCard>
        <span>João Pessoa, PB</span>
      </div>
      <div className="pilula">
        <nav aria-label="Principal">
          <a href="#trabalhos">Trabalhos</a>
          <a href="#servicos">Serviços</a>
          <a href="#reserva">Reserva</a>
        </nav>
        <a className="pilula__botao" href={whatsapp} target="_blank" rel="noopener">Pedir orçamento</a>
      </div>
    </header>
  );
}

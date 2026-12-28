import { useRef } from 'react';
import { useEmCena } from '../lib/useEmCena.js';

const arquivos = import.meta.glob('../assets/miniaturas/eventos/*.webp', { eager: true, import: 'default' });

// Em cada janela, a primeira foto é a que fica; as outras passam por cima dela, nesta ordem.
// Só fotos que não aparecem em outra parte do site, sem o casal e sem crianças
const janelas = [
  ['loja-clientes', 'heroi-doces', 'mar-caixinhas', 'palavrinhas-rosquinhas'],
  ['abc-letreiro', 'palavrinhas-bolo', 'heroi-copos', 'fazenda-potes'],
  ['boi-de-rua', 'fazenda-cadeira', 'mar-bolo', 'heroi-mesa']
];

const Janela = ({ i }) => (
  <span className="eventos__janela" style={{ '--i': i }} aria-hidden="true">
    {janelas[i].map((nome, j) => (
      <img key={nome} src={arquivos[`../assets/miniaturas/eventos/${nome}.webp`]} style={{ '--j': j }} alt="" width="374" height="220" loading="lazy" decoding="async" />
    ))}
  </span>
);

export default function Eventos() {
  const frase = useRef(null);
  const visto = useEmCena(frase, { threshold: 0.6 });
  return (
    <section className="eventos" aria-label="Eventos cobertos">
      <p ref={frase} data-visto={visto || undefined}>
        Já cobri <Janela i={0} /> <br className="eventos__cel" />mais de <br className="eventos__tela" />40 <br className="eventos__cel" />
        eventos <Janela i={1} /> em <br />
        <Janela i={2} /> João Pessoa <br className="eventos__cel" />e região.
      </p>
    </section>
  );
}

import { useSmoothScroll } from './lib/useSmoothScroll.js';
import Nav from './sections/Nav.jsx';
import Hero from './sections/Hero.jsx';
import Transicao from './sections/Transicao.jsx';
import Trabalhos from './sections/Trabalhos.jsx';
import Frase from './sections/Frase.jsx';
import TempoReal from './sections/TempoReal.jsx';
import Servicos from './sections/Servicos.jsx';

export default function App() {
  useSmoothScroll();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Transicao />
        <Trabalhos />
        <Frase />
        <TempoReal />
        <Servicos />
      </main>
    </>
  );
}

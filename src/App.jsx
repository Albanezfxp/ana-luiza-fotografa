import { useSmoothScroll } from './lib/useSmoothScroll.js';
import Nav from './sections/Nav.jsx';
import Hero from './sections/Hero.jsx';
import Transicao from './sections/Transicao.jsx';
import Trabalhos from './sections/Trabalhos.jsx';
import Frase from './sections/Frase.jsx';
import TempoReal from './sections/TempoReal.jsx';
import Eventos from './sections/Eventos.jsx';
import Servicos from './sections/Servicos.jsx';
import Depoimentos from './sections/Depoimentos.jsx';
import Sobre from './sections/Sobre.jsx';
import Reserva from './sections/Reserva.jsx';
import ESe from './sections/ESe.jsx';
import Rodape from './sections/Rodape.jsx';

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
        <Eventos />
        <Servicos />
        {/* Só em npm run dev até as clientes autorizarem */}
        {import.meta.env.DEV && <Depoimentos />}
        <Sobre />
        <Reserva />
        <ESe />
      </main>
      <Rodape />
    </>
  );
}

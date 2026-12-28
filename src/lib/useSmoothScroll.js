import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

let ativo = null;

// Leva a página até uma altura, pela mesma rolagem suave
export function rolarAte(y, aoChegar) {
  if (ativo) return ativo.scrollTo(y, { duration: 0.8, onComplete: aoChegar });
  window.scrollTo(0, y);
  requestAnimationFrame(() => requestAnimationFrame(aoChegar));
}

// Rolagem suave do Skiper30, no mesmo relógio do GSAP
export function useSmoothScroll() {
  // A fonte muda a altura dos textos: se chegar depois do carregamento, os pontos de rolagem precisam de nova medida
  useEffect(() => {
    let montado = true;
    if (document.fonts.status !== 'loaded') document.fonts.ready.then(() => montado && ScrollTrigger.refresh());
    return () => { montado = false; };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({ anchors: true });
    ativo = lenis;
    const tick = time => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    // Na frente do GSAP: rolar depois que ele escreve obriga a recalcular os estilos duas vezes por quadro
    gsap.ticker.add(tick, false, true);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      ativo = null;
    };
  }, []);
}

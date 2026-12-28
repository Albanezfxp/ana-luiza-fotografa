import { useEffect, useState } from 'react';

// Vira true na primeira vez em que o elemento entra na tela (ou na margem em volta dela)
export function useEmCena(ref, { rootMargin = '0px', threshold = 0 } = {}) {
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    if (visto || !ref.current) return undefined;
    const observador = new IntersectionObserver(leituras => leituras.at(-1).isIntersecting && setVisto(true), { rootMargin, threshold });
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, [ref, visto, rootMargin, threshold]);
  return visto;
}

import { useEffect, useRef } from 'react';

/**
 * Fond animé du Hero : champs de particules ondulants (vagues de données)
 * en perspective + poussière lumineuse. Canvas 2D léger, pause hors écran,
 * image fixe si l'utilisateur préfère réduire les animations.
 */
export default function HeroBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, t = 0, visible = true;
    let dust: { x: number; y: number; r: number; s: number; a: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dust = Array.from({ length: Math.min(70, Math.floor(w / 18)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.3,
        s: Math.random() * 0.3 + 0.05, a: Math.random() * 0.5 + 0.2,
      }));
    };

    // Champ de points ondulant. baseY(x) donne la ligne de base (montante vers la droite).
    const field = (rows: number, cols: number, baseY: (u: number) => number, depth: number, amp: number, phase: number) => {
      for (let r = 0; r < rows; r++) {
        const z = r / (rows - 1);               // 0 = loin, 1 = proche
        const persp = 0.35 + z * 0.65;
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1);
          const x = u * w;
          const y = baseY(u) + z * depth
            + Math.sin(u * 9 + t * 1.2 + r * 0.45 + phase) * amp * persp
            + Math.cos(u * 4 - t * 0.7 + r * 0.2) * amp * 0.5 * persp;
          const size = 0.5 + persp * 1.5;
          const alpha = (0.15 + z * 0.6) * (0.4 + 0.6 * Math.sin(u * Math.PI));
          ctx.fillStyle = `rgba(${z > 0.6 ? '0,229,255' : '64,140,255'},${alpha})`;
          ctx.fillRect(x, y, size, size);
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cols = Math.min(140, Math.floor(w / 10));
      // vague du bas, sur toute la largeur
      field(18, cols, (u) => h * 0.78 - u * h * 0.12, h * 0.22, 14, 0);
      // vague de droite, qui remonte
      field(16, Math.floor(cols * 0.6), (u) => h * 0.62 - u * h * 0.45, h * 0.25, 18, 2);

      for (const d of dust) {
        ctx.fillStyle = `rgba(0,229,255,${d.a})`;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
        if (!reduce) { d.y -= d.s; if (d.y < -5) { d.y = h + 5; d.x = Math.random() * w; } }
      }

      if (!reduce && visible) { t += 0.012; raf = requestAnimationFrame(draw); }
    };

    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; if (visible) start(); });
    const onVis = () => { visible = !document.hidden; if (visible) start(); };
    const onResize = () => { resize(); if (reduce) start(); };

    resize(); start();
    io.observe(canvas);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// Degradê da Aura (granulado, em movimento) na faixa de contato e no bloco "Próximo projeto".
// Manchas desenhadas em baixa resolução e ampliadas, o que já as deixa desfocadas.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const sat = (c) => { const [r, g, b] = hex(c).map((v) => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; return mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1)); };
  // paleta = cores dos projetos, só as mais vivas (cinza e bege deixariam o degradê apagado)
  const VIVAS = (window.PROJETOS || []).map((p) => p.cor).filter((c) => /^#[0-9a-f]{6}$/i.test(c) && sat(c) >= 0.3);
  if (VIVAS.length < 3) VIVAS.push('#e3a6b4', '#5f86b8', '#c4dc2f');

  function field(canvas, palette, base) {
    const ctx = canvas.getContext('2d');
    const cur = palette.map(hex), bg = hex(base);
    const blobs = cur.map((_, i) => ({ a: Math.random() * 6.28, b: Math.random() * 6.28, sp: 0.00012 + i * 0.000035, r: 0.38 + (i % 3) * 0.1 }));
    let w = 0, h = 0;
    const size = () => { const r = canvas.getBoundingClientRect(); w = canvas.width = Math.max(32, Math.round(r.width * 0.09)); h = canvas.height = Math.max(24, Math.round(r.height * 0.09)); };
    size(); addEventListener('resize', size);
    const draw = (t) => {
      ctx.fillStyle = `rgb(${bg})`; ctx.fillRect(0, 0, w, h);
      blobs.forEach((b, i) => {
        const x = w * (0.5 + 0.42 * Math.sin(b.a + t * b.sp * 1.3)), y = h * (0.5 + 0.42 * Math.cos(b.b + t * b.sp));
        const r = Math.max(w, h) * b.r * (1 + 0.15 * Math.sin(t * 0.0004 + i));
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${cur[i]},0.95)`); g.addColorStop(1, `rgba(${cur[i]},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      });
      if (!reduce) requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  const contato = document.querySelector('.contact .field');
  if (contato) field(contato, VIVAS, '#6a3f8f');
  // Próximo projeto: a cor do projeto seguinte domina, com as outras cores vivas em volta
  const next = document.querySelector('.next .field');
  if (next) {
    const c = getComputedStyle(next.closest('.next')).getPropertyValue('--c').trim();
    const cor = /^#[0-9a-f]{6}$/i.test(c) ? c : VIVAS[0];
    field(next, [cor, ...VIVAS.filter((x) => x !== cor).slice(0, 3), cor], cor);
  }
})();

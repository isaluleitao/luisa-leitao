(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const projetos = window.PROJETOS || [];

  /* ---------- idioma ---------- */
  const store = {
    get: () => { try { return localStorage.getItem('lang'); } catch { return null; } },
    set: (v) => { try { localStorage.setItem('lang', v); } catch {} },
  };
  let lang = new URLSearchParams(location.search).get('lang') || store.get()
    || (navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');
  if (lang !== 'en') lang = 'pt';
  // texto de um campo que pode ser {pt, en} ou uma string só
  const t = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] ?? v.pt) : v) ?? '';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // versões menores das fotos (geradas por foto: nome-600.webp e nome-1200.webp); variantes.js lista as que existem
  const VAR = window.VARIANTES || {};
  const srcset = (src, w, sizes) => {
    const ws = VAR[src]; if (!ws || !ws.length) return '';
    const base = src.replace(/\.webp$/, '');
    const s = ws.map((x) => `${base}-${x}.webp ${x}w`);
    if (w) s.push(`${src} ${w}w`);
    return ` srcset="${s.join(', ')}" sizes="${sizes}"`;
  };
  // cor clara pede texto escuro por cima
  const clara = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return false; const n = parseInt(m[1], 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6; };

  /* ---------- home: acordeão ---------- */
  // A faixa recorta a foto (object-fit: cover). Numa faixa alta, quem define a nitidez é a altura:
  // a largura que a foto ocupa de verdade é a maior entre a largura da faixa aberta e altura × proporção da foto.
  const CAPAS = window.CAPAS || {};
  const larguraCapa = (el, src) => {
    const mobile = matchMedia('(max-width: 800px)').matches;
    const r = el.getBoundingClientRect();
    const larg = mobile ? (r.width || innerWidth) : (r.width || innerWidth) * 0.6; // faixa aberta ≈ metade do reel
    const alt = mobile ? innerHeight * 0.62 : (r.height || innerHeight * 0.9);
    const d = CAPAS[src]; const prop = d ? d[0] / d[1] : 1;
    return Math.ceil(Math.max(larg, alt * prop) * 1.05) + 'px'; // 1.05: o zoom de 4% ao passar o mouse
  };
  function renderReel(el) {
    el.innerHTML = projetos.map((p, i) => `
      <a class="strip${i === 0 ? ' is-open' : ''}" href="/projetos/${p.slug}" style="--c:${p.cor || '#ddc9c0'}; --i:${i}">
        <img src="${p.capa}"${srcset(p.capa, (CAPAS[p.capa] || [])[0], larguraCapa(el, p.capa))} alt="" ${i === 0 ? 'fetchpriority="high"' : (i < 3 ? '' : 'loading="lazy"')} style="object-position:${p.capaPosicao || 'center'}">
        <span class="strip__tab" aria-hidden="true">${esc(t(p.titulo))}</span>
        <span class="strip__card">
          <h2>${esc(t(p.titulo))}</h2>
          <p>${esc([p.ano, t(p.area)].filter(Boolean).join(', '))}</p>
          <span>${lang === 'pt' ? 'Ver projeto' : 'See project'}</span>
        </span>
      </a>`).join('');
    const strips = $$('.strip', el);
    const open = (s) => strips.forEach((x) => x.classList.toggle('is-open', x === s));
    strips.forEach((s) => {
      s.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(s); });
      s.addEventListener('focus', () => open(s));
    });
    // janela mudou de tamanho (ou celular girou): recalcula a largura de cada capa
    let tr = 0;
    addEventListener('resize', () => {
      clearTimeout(tr);
      tr = setTimeout(() => strips.forEach((s, i) => { const img = $('img', s); if (img.hasAttribute('sizes')) img.sizes = larguraCapa(el, projetos[i].capa); }), 200);
    });
  }

  /* ---------- página de projeto ---------- */
  function media(m) {
    const alt = esc(t(m.alt));
    const cls = [m.forma || 'half', m.recorte ? 'cut' : ''].join(' ').trim();
    const cap = m.legenda ? `<figcaption>${esc(t(m.legenda))}</figcaption>` : '';
    // proporção da mídia: a figura fica do tamanho da foto (cabe na tela) e a legenda alinha com ela
    const ar = m.w && m.h ? ` style="--ar:${(m.w / m.h).toFixed(4)}"` : '';
    if (m.tipo === 'video') {
      const attrs = m.completo
        ? `controls playsinline preload="metadata"`
        : `muted autoplay loop playsinline preload="metadata" data-auto`;
      return `<figure class="${cls} reveal"${ar}><video src="${m.src}" poster="${m.poster || ''}" ${attrs} aria-label="${alt}" width="${m.w || ''}" height="${m.h || ''}"></video>${cap}</figure>`;
    }
    const sz = { full: '100vw', wide: '(max-width: 800px) 100vw, 66vw', half: '(max-width: 800px) 100vw, 50vw', quarter: '(max-width: 800px) 50vw, 25vw' }[m.forma] || '(max-width: 800px) 50vw, 33vw';
    return `<figure class="${cls} reveal"${ar}><img src="${m.src}"${srcset(m.src, m.w, sz)} alt="${alt}" loading="lazy" width="${m.w || ''}" height="${m.h || ''}">${cap}</figure>`;
  }

  // cada projeto abre do topo (o navegador às vezes guarda a rolagem da página anterior)
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function renderProject(main) {
    const slug = location.pathname.split('/').filter(Boolean).pop() === 'projeto.html'
      ? new URLSearchParams(location.search).get('p')
      : location.pathname.split('/').filter(Boolean).pop();
    const i = projetos.findIndex((p) => p.slug === slug);
    if (i < 0) {
      // endereço de projeto que não existe
      document.title = lang === 'pt' ? 'Página não encontrada · Luísa Leitão' : 'Page not found · Luísa Leitão';
      main.innerHTML = `<section class="nf"><h1>${lang === 'pt' ? 'Página não encontrada' : 'Page not found'}</h1><p><a href="/">${lang === 'pt' ? 'Voltar para a capa' : 'Back to the home page'}</a></p></section>`;
      return;
    }
    const p = projetos[i];
    const next = projetos[(i + 1) % projetos.length];
    const L = lang === 'pt'
      ? { ano: 'Ano', area: 'Contexto', equipe: 'Equipe', creditos: 'Créditos', prox: 'Próximo projeto' }
      : { ano: 'Year', area: 'Context', equipe: 'Team', creditos: 'Credits', prox: 'Next project' };
    const row = (k, v) => (t(v) ? `<div><dt>${L[k]}</dt><dd>${esc(t(v))}</dd></div>` : '');
    const link = p.link ? `<p><a href="${p.link.url}" target="_blank" rel="noopener">${esc(t(p.link.texto))}</a></p>` : '';

    document.title = `${t(p.titulo)} · Luísa Leitão`;
    document.body.style.setProperty('--c', p.cor || '#ddc9c0');
    main.innerHTML = `
      <article>
        <header class="p-head">
          <h1>${esc(t(p.titulo))}</h1>
          <dl class="p-meta reveal">${row('ano', p.ano)}${row('area', p.area)}${row('equipe', p.equipe)}${row('creditos', p.creditos)}</dl>
          <div class="p-text reveal">${t(p.texto).map((x) => `<p>${esc(x)}</p>`).join('')}${link}</div>
        </header>
        <div class="gallery">${p.midia.map(media).join('')}</div>
      </article>
      <a class="next${clara(next.cor) ? ' next--claro' : ''}" href="/projetos/${next.slug}" style="--c:${next.cor || '#ddc9c0'}"><canvas class="field" aria-hidden="true"></canvas><span class="grain" aria-hidden="true"></span><span class="next__label">${L.prox}</span><span class="next__name reveal">${esc(t(next.titulo))}</span></a>`;
  }

  /* ---------- montar ---------- */
  function render() {
    root.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('img[data-alt-en]').forEach((img) => {
      img.dataset.altPt ??= img.alt;
      img.alt = lang === 'en' ? img.dataset.altEn : img.dataset.altPt;
    });
    const reel = $('.reel');
    const main = $('main#conteudo');
    $$('[data-drop]').forEach((ul) => { ul.innerHTML = projetos.map((p, i) => `<li style="--i:${i}"><a href="/projetos/${p.slug}"><span class="t">${esc(t(p.titulo))}</span></a></li>`).join(''); });
    if (reel) renderReel(reel);
    if (main) { renderProject(main); scrollTo(0, 0); }
    watch();
  }

  $$('[data-lang-toggle]').forEach((b) => b.addEventListener('click', () => {
    lang = lang === 'pt' ? 'en' : 'pt';
    store.set(lang);
    render();
  }));

  /* ---------- revelar ao rolar; vídeos só tocam quando visíveis ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  // vídeos curtos: mudos e em loop, tocam sozinhos quando aparecem (também no celular).
  // Se o aparelho bloquear (modo economia no iPhone), aparecem os controles.
  const vio = new IntersectionObserver((entries) => entries.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting && !v.dataset.paused) v.play().catch(() => { v.controls = true; });
    else v.pause();
  }), { threshold: 0.25 });

  function watch() {
    $$('.reveal:not(.is-in)').forEach((el) => io.observe(el));
    $$('video[data-auto]').forEach((v) => {
      v.muted = true; v.defaultMuted = true; v.playsInline = true;
      v.setAttribute('webkit-playsinline', '');
      if (reduce) v.removeAttribute('autoplay');
      // toque pausa e retoma
      v.addEventListener('click', () => { if (v.paused) { delete v.dataset.paused; v.play().catch(() => {}); } else { v.dataset.paused = '1'; v.pause(); } });
      vio.observe(v);
    });
  }


  /* ---------- menu Projetos: abre no clique (e no hover, pelo CSS) ---------- */
  $$('.drop').forEach((d) => {
    const b = $('.drop__btn', d);
    const set = (v) => { d.classList.toggle('is-open', v); b.setAttribute('aria-expanded', v); };
    b.addEventListener('click', () => set(!d.classList.contains('is-open')));
    document.addEventListener('click', (e) => { if (!d.contains(e.target)) set(false); });
    d.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); b.focus(); } });
  });

  const top = $('.top');
  if (top) root.style.setProperty('--top-h', top.offsetHeight + 'px');
  render();
})();

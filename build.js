// Roda na Vercel a cada publicação (vercel.json > buildCommand). Não precisa de nenhuma instalação.
// Gera, a partir de projetos.js:
//   projetos/<slug>.html  página de cada projeto com título, descrição e imagem próprios (para Google e WhatsApp)
//   sitemap.xml           lista das páginas para o Google
//   variantes.js          quais fotos têm versão menor (nome-600.webp, nome-1200.webp)
// Esses arquivos não vão para o GitHub (.gitignore): são refeitos em toda publicação.
const fs = require('fs');
const path = require('path');

const SITE = 'https://luisaleitao.vercel.app';
const ROOT = __dirname;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// projetos.js define window.PROJETOS
global.window = {};
require(path.join(ROOT, 'projetos.js'));
const projetos = window.PROJETOS || [];

// 1. variantes das fotos
const variantes = {};
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) { walk(full); continue; }
    const m = /^(.*)-(600|1200)\.webp$/.exec(f.name);
    if (!m) continue;
    const src = '/' + path.relative(ROOT, path.join(dir, m[1] + '.webp')).split(path.sep).join('/');
    (variantes[src] = variantes[src] || []).push(+m[2]);
  }
})(path.join(ROOT, 'assets', 'img'));
for (const k of Object.keys(variantes)) variantes[k].sort((a, b) => a - b);
// largura e altura de cada foto de capa (lidas do cabeçalho do .webp): a capa precisa saber o tamanho do original
// para escolher a versão certa, porque a faixa recorta a foto pela altura
const tamanhoWebp = (file) => {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
  const tipo = b.toString('ascii', 12, 16);
  if (tipo === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (tipo === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  if (tipo === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  return null;
};
const capas = {};
for (const p of projetos) {
  const f = p.capa && path.join(ROOT, p.capa);
  if (f && /\.webp$/.test(f) && fs.existsSync(f)) { const t = tamanhoWebp(f); if (t) capas[p.capa] = t; }
}
fs.writeFileSync(path.join(ROOT, 'variantes.js'), '// gerado por build.js\nwindow.VARIANTES = ' + JSON.stringify(variantes) + ';\nwindow.CAPAS = ' + JSON.stringify(capas) + ';\n');

// 2. páginas de projeto
const modelo = fs.readFileSync(path.join(ROOT, 'projeto.html'), 'utf8');
fs.mkdirSync(path.join(ROOT, 'projetos'), { recursive: true });
const resumo = (p) => {
  const t = (p.texto && p.texto.pt && p.texto.pt[0]) || '';
  return t.length > 155 ? t.slice(0, 152).replace(/\s+\S*$/, '') + '…' : t;
};
for (const p of projetos) {
  const url = `${SITE}/projetos/${p.slug}`;
  const titulo = `${p.titulo.pt} · Luísa Leitão`;
  // imagem de compartilhamento em JPG 1200x630 (assets/og/<slug>.jpg); sem ela, usa a geral
  const capa = fs.existsSync(path.join(ROOT, 'assets', 'og', `${p.slug}.jpg`)) ? `${SITE}/assets/og/${p.slug}.jpg` : `${SITE}/assets/og.jpg?v=3`;
  const head = [
    `<title>${esc(titulo)}</title>`,
    `<meta name="description" content="${esc(resumo(p))}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${esc(titulo)}">`,
    `<meta property="og:description" content="${esc(resumo(p))}">`,
    `<meta property="og:image" content="${capa}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:type" content="article">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ].join('\n');
  let html = modelo
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<meta property="og:[^>]*>\n?/g, '')
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + head);
  fs.writeFileSync(path.join(ROOT, 'projetos', `${p.slug}.html`), html);
}

// 3. sitemap
const hoje = new Date().toISOString().slice(0, 10);
const urls = [`${SITE}/`, ...projetos.map((p) => `${SITE}/projetos/${p.slug}`)];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${hoje}</lastmod></url>`).join('\n') + '\n</urlset>\n');

console.log(`build: ${projetos.length} páginas de projeto, ${Object.keys(variantes).length} fotos com versões menores`);

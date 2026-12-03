// ml. · Modelos de landing page · funções comuns aos dois modelos.

export const PACOTES = {
  start: { nome: 'Start', secoes: ['abertura', 'sobre', 'servicos', 'contato'] },
  essencial: { nome: 'Essencial', secoes: ['abertura', 'sobre', 'servicos', 'como', 'espaco', 'contato'] },
  completa: { nome: 'Completa', secoes: ['abertura', 'sobre', 'servicos', 'como', 'espaco', 'prova', 'faq', 'contato'] },
};

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Contraste (WCAG) para escolher automaticamente a cor do texto sobre cores do cliente.
const lum = (hex) => {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contraste = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
export const textoSobre = (fundo, claro = '#FFFFFF', escuro = '#111111') =>
  contraste(fundo, claro) >= contraste(fundo, escuro) ? claro : escuro;

export const avisosContraste = (tema) => {
  const av = [];
  const pares = [
    ['texto sobre fundo', tema.texto, tema.fundo, 4.5],
    ['primária sobre fundo', tema.primaria, tema.fundo, 4.5],
    ['botão (texto sobre acento)', textoSobre(tema.acento), tema.acento, 4.5],
    ['texto sobre primária', textoSobre(tema.primaria), tema.primaria, 4.5],
  ];
  for (const [n, a, b, min] of pares) {
    const c = contraste(a, b);
    if (c < min) av.push(`${n}: ${c.toFixed(2)}:1 (mínimo ${min}:1)`);
  }
  return av;
};

export const waLink = (wa) => {
  if (!wa?.numero) return '#contato';
  const n = wa.numero.replace(/\D/g, '');
  return `https://wa.me/${n}${wa.mensagem ? `?text=${encodeURIComponent(wa.mensagem)}` : ''}`;
};

export const mapaLink = (c) =>
  c.mapa || (c.endereco ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.endereco)}` : '');

// Ícones: grade 24, linha 2, pontas arredondadas, sem preenchimento.
const P = {
  atividade: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  coluna: '<path d="M12 3v18"/><path d="M8 6h8M7 10.5h10M8 15h8M9 19h6"/>',
  escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  folha: '<path d="M5 19C5 10 10 5 20 5c0 10-5 15-14 15"/><path d="M5 19l8-8"/>',
  pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  casa: '<path d="M4 11l8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M10 21v-6h4v6"/>',
  coracao: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  sorriso: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.3 2 4 2s3-.5 4-2"/><path d="M9 9.5h.01M15 9.5h.01"/>',
  balanca: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  estrela: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  documento: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  maca: '<path d="M12 7c-2-2-7-1.5-7 4 0 5 3 9 5 9 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-9 0-5.5-5-6-7-4z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
  dente: '<path d="M7 4c-2 0-3 2-3 4 0 3 1.5 4 2 7 .4 3 1 5 2.2 5 1.5 0 1.3-4.5 3.8-4.5s2.3 4.5 3.8 4.5c1.2 0 1.8-2 2.2-5 .5-3 2-4 2-7 0-2-1-4-3-4-2 0-3 1-5 1S9 4 7 4z"/>',
  brilho: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>',
  whatsapp: '<path d="M4 20l1.4-4.1A8 8 0 1 1 8.2 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-.9-.4-1.6-1.1-2-2l.8-1-1-2z"/>',
};
export const icone = (nome, cls = 'ic') =>
  `<svg class="${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[nome] || P.estrela}</svg>`;

// Área de foto: no exemplo, forma neutra com rótulo; com cliente, a imagem real.
export const foto = (src, rotulo, cls = '') =>
  src
    ? `<img class="foto ${cls}" src="${esc(src)}" alt="${esc(rotulo)}" loading="lazy">`
    : `<div class="foto foto-vazia ${cls}" role="img" aria-label="${esc(rotulo)}"><span>${esc(rotulo)}</span></div>`;

export const marcaTopo = (m) =>
  m.logo
    ? `<img class="logo" src="${esc(m.logo)}" alt="${esc(m.nome)}">`
    : `<span class="logo-nome">${esc(m.nome)}</span>`;

export const fontesLink = (tema) => {
  const fams = [tema.fonteTitulo, tema.fonteTexto].filter((f, i, arr) => arr.findIndex((g) => g.familia === f.familia) === i)
    .map((f) => `family=${f.familia.replace(/ /g, '+')}${f.eixos ? `:${f.eixos}` : ''}`).join('&');
  return `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?${fams}&display=swap" rel="stylesheet">`;
};

export const varsTema = (tema) => `:root{
  --primaria:${tema.primaria};--sobre-primaria:${textoSobre(tema.primaria)};
  --fundo:${tema.fundo};--texto:${tema.texto};
  --acento:${tema.acento};--sobre-acento:${textoSobre(tema.acento)};
  --suave:${tema.suave};
  --f-titulo:'${tema.fonteTitulo.familia}',system-ui,sans-serif;--f-texto:'${tema.fonteTexto.familia}',system-ui,sans-serif;
  --peso-titulo:${tema.pesoTitulo};
}`;

export const head = (c, tema, css) => {
  const ld = {
    '@context': 'https://schema.org', '@type': 'ProfessionalService',
    name: c.marca.nome, description: c.meta.descricao,
    ...(c.contato.endereco ? { address: c.contato.endereco } : {}),
    ...(c.meta.url ? { url: c.meta.url } : {}),
  };
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.meta.titulo)}</title>
<meta name="description" content="${esc(c.meta.descricao)}">
<meta property="og:title" content="${esc(c.meta.titulo)}">
<meta property="og:description" content="${esc(c.meta.descricao)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
${c.meta.url ? `<link rel="canonical" href="${esc(c.meta.url)}">` : ''}
${c.exemplo ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="${tema.primaria}">
${fontesLink(tema)}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${varsTema(tema)}
${BASE_CSS}
${css}
${tema.cssExtra || ''}</style>
</head>`;
};

const BASE_CSS = `*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--fundo);color:var(--texto);font-family:var(--f-texto);font-size:17px;line-height:1.6}
img{max-width:100%;display:block}
a{color:inherit}
h1,h2,h3{font-family:var(--f-titulo);font-weight:var(--peso-titulo);margin:0;text-wrap:balance}
p{margin:0}
.wrap{width:min(1160px,100% - 48px);margin-inline:auto}
.ic{width:24px;height:24px;flex:none}
.foto{width:100%;height:100%;object-fit:cover}
.foto-vazia{display:flex;align-items:flex-end;padding:16px;background:
  repeating-linear-gradient(135deg,color-mix(in srgb,var(--primaria) 9%,transparent) 0 1px,transparent 1px 14px),
  color-mix(in srgb,var(--primaria) 12%,var(--fundo));color:color-mix(in srgb,var(--texto) 70%,transparent)}
.foto-vazia span{font-size:12px;letter-spacing:.06em;text-transform:uppercase;font-weight:600;background:var(--fundo);padding:4px 8px;border-radius:4px}
.btn{display:inline-flex;align-items:center;gap:10px;background:var(--acento);color:var(--sobre-acento);text-decoration:none;font-weight:600;font-size:16px;padding:15px 24px;border-radius:999px;transition:transform .15s ease,filter .15s ease}
.btn:hover{filter:brightness(1.06);transform:translateY(-1px)}
.btn:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--acento);outline-offset:3px}
.wa-flutuante{position:fixed;right:16px;bottom:16px;z-index:50;width:56px;height:56px;border-radius:50%;display:none;align-items:center;justify-content:center;background:var(--acento);color:var(--sobre-acento);box-shadow:0 6px 20px rgba(0,0,0,.18)}
.wa-flutuante .ic{width:28px;height:28px}
@media (max-width:760px){.wa-flutuante{display:flex}}
details summary{cursor:pointer;list-style:none}
details summary::-webkit-details-marker{display:none}
.credito{font-size:12px;opacity:.6;text-decoration:none}
.credito:hover{opacity:1}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn{transition:none}}
/* barra das prévias (só no exemplo) */
.demo{position:sticky;top:0;z-index:100;background:#16231E;color:#EDE6D9;font:500 13px/1.3 Inter,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:center;padding:9px 16px}
.demo b{font-weight:600;color:#fff}
.demo nav{display:flex;gap:4px;flex-wrap:wrap}
.demo a{color:#EDE6D9;text-decoration:none;padding:4px 10px;border-radius:999px;border:1px solid rgba(237,230,217,.25)}
.demo a.voltar{border-color:transparent;text-decoration:underline;text-underline-offset:3px}
.demo a[aria-current]{background:#C4512D;border-color:#C4512D;color:#fff}`;

export const barraDemo = (modelo, pacote, raiz = '..') => {
  const mods = [['sereno', 'A · Sereno'], ['marcante', 'B · Marcante']];
  const pacs = ['start', 'essencial', 'completa'];
  return `<div class="demo" role="navigation" aria-label="Prévias dos modelos">
<a class="voltar" href="${raiz}/index.html">Voltar aos modelos</a>
<span><b>Exemplo fictício</b></span>
<nav>${mods.map(([m, n]) => `<a href="${raiz}/${m}-${pacote}/index.html"${m === modelo ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
<nav>${pacs.map((p) => `<a href="${raiz}/${modelo}-${p}/index.html"${p === pacote ? ' aria-current="page"' : ''}>${PACOTES[p].nome}</a>`).join('')}</nav>
<a class="voltar" href="${raiz}/montar/index.html">Monte com a sua marca</a>
</div>`;
};

export const rodapeCredito = '<a class="credito" href="https://mateuslopes.com.br" target="_blank" rel="noopener">Site por ml.</a>';

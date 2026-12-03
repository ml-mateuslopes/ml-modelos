// Fontes e paletas de cada modelo, e o tema montado a partir de 2 cores do cliente.
import { contraste } from './lib.mjs';

export const FONTES = {
  sereno: [
    { id: 'fraunces', nome: 'Fraunces', descricao: 'Serifada suave', familia: 'Fraunces', eixos: 'opsz,wght@9..144,300;9..144,400;9..144,500', peso: 400 },
    { id: 'cormorant', nome: 'Cormorant', descricao: 'Serifada elegante', familia: 'Cormorant Garamond', eixos: 'wght@400;500;600', peso: 500,
      css: '.abertura h1{font-weight:500;font-size:clamp(44px,6.2vw,76px)}.h2{font-size:clamp(36px,4.4vw,52px)}' },
    { id: 'manrope', nome: 'Manrope', descricao: 'Sem serifa, leve', familia: 'Manrope', eixos: 'wght@300;400;500;600', peso: 500,
      css: '.abertura h1{font-weight:300;letter-spacing:-.03em}' },
  ],
  marcante: [
    { id: 'archivo', nome: 'Archivo', descricao: 'Grotesca forte', familia: 'Archivo', eixos: 'wght@600;700;800', peso: 700 },
    { id: 'anton', nome: 'Anton', descricao: 'Condensada de impacto', familia: 'Anton', eixos: '', peso: 400,
      css: 'h1,h2,h3,.grande{font-weight:400!important;letter-spacing:0!important;text-transform:uppercase}.lista h3,.passos h3,.bl h3,.faq summary,.infos h3{text-transform:none;font-family:var(--f-texto);font-weight:600!important;letter-spacing:-.01em!important}' },
    { id: 'dmserif', nome: 'DM Serif', descricao: 'Serifada marcante', familia: 'DM Serif Display', eixos: '', peso: 400,
      css: 'h1,h2,h3,.grande{font-weight:400!important;letter-spacing:-.02em!important}.faq summary{font-weight:400}' },
  ],
};

// Sugestões de 2 cores (principal + destaque). O cliente pode escolher qualquer outra.
export const PALETAS = {
  sereno: [
    { nome: 'Sálvia', primaria: '#3E5C53', acento: '#3E5C53' },
    { nome: 'Areia', primaria: '#7A5A3C', acento: '#7A5A3C' },
    { nome: 'Lavanda', primaria: '#5B4E7A', acento: '#5B4E7A' },
    { nome: 'Oceano', primaria: '#2F5A70', acento: '#2F5A70' },
    { nome: 'Rosé', primaria: '#8A4E5A', acento: '#8A4E5A' },
    { nome: 'Oliva', primaria: '#566139', acento: '#566139' },
  ],
  marcante: [
    { nome: 'Berinjela', primaria: '#3A1D2C', acento: '#C7335F' },
    { nome: 'Grafite', primaria: '#1F2328', acento: '#D9481F' },
    { nome: 'Petróleo', primaria: '#0F3B40', acento: '#C25E3A' },
    { nome: 'Marinho', primaria: '#182848', acento: '#2E7DD1' },
    { nome: 'Floresta', primaria: '#1F3A2A', acento: '#B8572E' },
    { nome: 'Vinho', primaria: '#4A1420', acento: '#B9862F' },
  ],
};

const hexRgb = (h) => [0, 2, 4].map((i) => parseInt(h.replace('#', '').slice(i, i + 2), 16));
const rgbHex = (r) => '#' + r.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
export const misturar = (a, b, t) => { const x = hexRgb(a), y = hexRgb(b); return rgbHex(x.map((v, i) => v + (y[i] - v) * t)); };

// Escurece a cor até ter contraste mínimo com o fundo (para quando ela vira texto).
const garantir = (cor, fundo, min = 4.5) => {
  let c = cor; let i = 0;
  while (contraste(c, fundo) < min && i < 20) { c = misturar(c, '#000000', 0.08); i++; }
  return c;
};

export const normalizarHex = (v, padrao) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v.toUpperCase() : padrao);

export function derivarTema(modelo, { primaria, acento, fonte }, base) {
  const papel = modelo === 'sereno' ? '#F8F4EE' : '#F6F2EC';
  const p = normalizarHex(primaria, base.primaria);
  const a = normalizarHex(acento, p);
  const fundo = misturar(papel, p, 0.04);
  const f = (FONTES[modelo].find((x) => x.id === fonte) || FONTES[modelo][0]);
  return {
    ...base,
    // No Sereno a principal vira texto de título: precisa de contraste com o fundo.
    primaria: modelo === 'sereno' ? garantir(p, fundo) : p,
    acento: a,
    fundo,
    suave: misturar(papel, p, modelo === 'sereno' ? 0.11 : 0.09),
    texto: misturar('#141414', p, 0.25),
    fonteTitulo: { familia: f.familia, eixos: f.eixos },
    pesoTitulo: f.peso,
    cssExtra: f.css || '',
  };
}

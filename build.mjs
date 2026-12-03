// ml. · Modelos de landing page · gerador
// Prévias:  node build.mjs exemplo            -> dist/ com as 6 prévias e a página de escolha
// Cliente:  node build.mjs cliente <conteudo.json> <sereno|marcante> <start|essencial|completa> [tema.json] [saida]
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';
import { PACOTES, barraDemo, avisosContraste } from './src/lib.mjs';
import * as sereno from './src/sereno.mjs';
import * as marcante from './src/marcante.mjs';

const MODELOS = { sereno, marcante };
const raiz = dirname(fileURLToPath(import.meta.url));
const ler = (p) => JSON.parse(readFileSync(p, 'utf8'));

function gerar(conteudo, modelo, pacote, tema, extra = '') {
  const M = MODELOS[modelo];
  if (!M) throw new Error(`Modelo desconhecido: ${modelo}`);
  if (!PACOTES[pacote]) throw new Error(`Pacote desconhecido: ${pacote}`);
  const t = { ...M.temaPadrao, ...(tema || {}) };
  const av = avisosContraste(t);
  if (av.length) console.warn(`Aviso de contraste (${modelo}-${pacote}):\n  ${av.join('\n  ')}`);
  return M.render(conteudo, t, PACOTES[pacote].secoes, extra);
}

const [modo, ...args] = process.argv.slice(2);

if (modo === 'exemplo') {
  const c = ler(join(raiz, 'conteudo/exemplo.json'));
  const dist = join(raiz, 'dist');
  rmSync(dist, { recursive: true, force: true });
  for (const m of Object.keys(MODELOS)) for (const p of Object.keys(PACOTES)) {
    const dir = join(dist, `${m}-${p}`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), gerar(c, m, p, null, barraDemo(m, p)));
  }
  writeFileSync(join(dist, 'index.html'), readFileSync(join(raiz, 'src/escolha.html'), 'utf8'));
  // Monte sua prévia: tudo roda no navegador do visitante; nada é enviado.
  const js = buildSync({ entryPoints: [join(raiz, 'src/montar-entrada.mjs')], bundle: true, minify: true, format: 'iife', write: false, target: 'es2020' }).outputFiles[0].text;
  mkdirSync(join(dist, 'montar'), { recursive: true });
  writeFileSync(join(dist, 'montar/index.html'), readFileSync(join(raiz, 'src/montar.html'), 'utf8').replace('<!--ML_BUNDLE-->', () => `<script>${js.replace(/<\/script/gi, '<\\/script')}</script>`));
  console.log('Prévias geradas em dist/');
} else if (modo === 'cliente') {
  const [arq, modelo, pacote, temaArq, saida = 'dist-cliente'] = args;
  const html = gerar(ler(arq), modelo, pacote, temaArq ? ler(temaArq) : null);
  mkdirSync(saida, { recursive: true });
  writeFileSync(join(saida, 'index.html'), html);
  console.log(`Página gerada em ${saida}/index.html`);
} else {
  console.log('Uso: node build.mjs exemplo | node build.mjs cliente <conteudo.json> <modelo> <pacote> [tema.json] [saida]');
}

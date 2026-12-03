// Pacote que roda no navegador do visitante, na página "Monte sua prévia".
import { PACOTES } from './lib.mjs';
import * as sereno from './sereno.mjs';
import * as marcante from './marcante.mjs';
import { FONTES, PALETAS, derivarTema } from './estilos.mjs';
import { AREAS, conteudoPrevia } from './profissoes.mjs';

const MODELOS = { sereno, marcante };

const AVISO = `<div style="position:sticky;top:0;z-index:100;background:#16231E;color:#EDE6D9;font:500 12px/1.4 Inter,system-ui,sans-serif;text-align:center;padding:8px 14px">Prévia com textos de exemplo. Suas fotos não saem do seu aparelho.</div>`;

function gerar(estado) {
  const M = MODELOS[estado.modelo];
  const tema = derivarTema(estado.modelo, estado, M.temaPadrao);
  const c = conteudoPrevia(estado);
  return M.render(c, tema, PACOTES[estado.pacote].secoes, AVISO);
}

window.ML = { gerar, FONTES, PALETAS, AREAS, PACOTES };

// Modelo B · Marcante — tipografia grande, blocos de cor, foto sangrada.
import { esc, icone, foto, marcaTopo, waLink, mapaLink, head, rodapeCredito } from './lib.mjs';

export const temaPadrao = {
  primaria: '#3A1D2C', fundo: '#F5F0EB', texto: '#1E1218', acento: '#C7335F', suave: '#EAE1DA',
  fonteTitulo: { familia: 'Archivo', eixos: 'wght@600;700;800' },
  fonteTexto: { familia: 'Inter', eixos: 'wght@400;500;600' },
  pesoTitulo: 700,
};

const CSS = `
.btn{border-radius:10px}
.rotulo{display:block;font-size:18px;font-weight:500;margin-bottom:24px}
section{padding:112px 0}
.h2{font-size:clamp(36px,5vw,64px);line-height:1;letter-spacing:-.03em}

.abertura{display:grid;grid-template-columns:1.15fr .85fr;min-height:min(92vh,860px);padding:0}
.abertura .bloco{background:var(--primaria);color:var(--sobre-primaria);padding:36px max(24px,calc((100vw - 1160px)/2)) 64px;padding-right:64px;display:flex;flex-direction:column}
.topo{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:auto}
.logo{height:44px;width:auto}
.logo-nome{font-family:var(--f-titulo);font-weight:700;font-size:22px;letter-spacing:-.01em}
.topo a{font-size:15px;font-weight:600;text-decoration:none;border-bottom:2px solid var(--acento);padding-bottom:2px}
.abertura .conteudo{padding:72px 0 0}
.abertura .rotulo{color:inherit;opacity:.9}
.abertura h1{font-size:clamp(44px,6.4vw,92px);line-height:.96;letter-spacing:-.04em;font-weight:800;max-width:11em}
.abertura .apoio{font-size:19px;max-width:30em;margin:32px 0 40px;opacity:.88}
.abertura .linha{display:flex;align-items:center;flex-wrap:wrap;gap:20px 28px}
.registro{font-size:14px;opacity:.7}
.abertura .imagem{position:relative;min-height:420px}
.abertura .imagem>*{position:absolute;inset:0}
.ponto{display:inline-block;width:.18em;height:.18em;border-radius:50%;background:var(--acento);margin-left:.06em;vertical-align:baseline}

.sobre .wrap{display:grid;grid-template-columns:7fr 4fr;gap:96px;align-items:center}
.sobre .quadro{aspect-ratio:3/4;overflow:hidden}
.sobre .textos{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:40px;font-size:17px}
.destaques{display:grid;grid-template-columns:repeat(3,1fr);gap:0;list-style:none;padding:0;margin:48px 0 0;border-top:2px solid var(--texto)}
.destaques li{padding:18px 16px 0 0;font-weight:600;font-size:16px;line-height:1.35}
.destaques li::before{content:"";display:block;width:10px;height:10px;border-radius:50%;background:var(--acento);margin-bottom:12px}

.servicos{background:var(--suave)}
.servicos .cab{display:flex;justify-content:space-between;align-items:end;gap:32px;margin-bottom:56px;flex-wrap:wrap}
.lista{list-style:none;margin:0;padding:0;border-top:2px solid var(--texto);counter-reset:s}
.lista li{display:grid;grid-template-columns:48px 1fr 1.2fr;gap:24px;align-items:center;padding:28px 0;border-bottom:1px solid color-mix(in srgb,var(--texto) 25%,transparent);counter-increment:s;transition:padding .2s ease}
.lista h3{font-size:clamp(22px,2.4vw,30px);letter-spacing:-.02em;line-height:1.1}
.lista p{color:color-mix(in srgb,var(--texto) 78%,transparent)}
.lista .ic{color:var(--acento);width:28px;height:28px}
@media (hover:hover){.lista li:hover{padding-left:12px}}

.como{background:var(--primaria);color:var(--sobre-primaria)}
.como .cab{margin-bottom:64px;max-width:820px}
.como .rotulo{color:inherit}
.passos{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:0;list-style:none;margin:0;padding:0;counter-reset:p}
.passos li{counter-increment:p;padding:0 28px 0 0;border-left:2px solid color-mix(in srgb,var(--sobre-primaria) 30%,transparent);padding-left:24px}
.passos li::before{content:counter(p);display:block;font-family:var(--f-titulo);font-weight:800;font-size:72px;line-height:1;letter-spacing:-.04em;margin-bottom:20px;color:color-mix(in srgb,var(--acento) 55%,var(--sobre-primaria))}
.passos h3{font-size:22px;margin-bottom:8px;letter-spacing:-.01em}
.passos p{opacity:.85;font-size:16px}

.espaco .cab{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:end;margin-bottom:48px}
.espaco .cab p{font-size:19px}
.mosaico{display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:220px;gap:12px}
.mosaico>*{overflow:hidden}
.mosaico>:nth-child(1){grid-column:span 4;grid-row:span 2}
.mosaico>:nth-child(2){grid-column:span 2}
.mosaico>:nth-child(3){grid-column:span 2}
.mosaico.n3>:nth-child(3){grid-column:span 2}
.mosaico.n4>:nth-child(4){grid-column:span 6;grid-row:span 1}

.prova .cab{margin-bottom:56px}
.blocos{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.bl{padding:36px 32px 40px;background:var(--suave);display:flex;flex-direction:column;justify-content:flex-end;gap:14px;min-height:240px}
.bl:nth-child(2){background:var(--acento);color:var(--sobre-acento)}
.bl .num{font-family:var(--f-titulo);font-weight:800;font-size:15px;letter-spacing:.1em}
.bl h3{font-size:28px;line-height:1.05;letter-spacing:-.02em}
.depo blockquote{margin:0;font-family:var(--f-titulo);font-weight:600;font-size:22px;line-height:1.3;letter-spacing:-.01em}

.faq{background:var(--suave)}
.faq .wrap{display:grid;grid-template-columns:5fr 7fr;gap:72px;align-items:start}
.faq .cab{position:sticky;top:32px}
.faq details{border-top:2px solid var(--texto);padding:24px 0}
.faq details:last-child{border-bottom:2px solid var(--texto)}
.faq summary{display:flex;justify-content:space-between;gap:20px;font-family:var(--f-titulo);font-weight:700;font-size:22px;letter-spacing:-.01em;line-height:1.2}
.faq summary .ic{color:var(--acento);transition:transform .2s}
.faq details[open] summary .ic{transform:rotate(45deg)}
.faq details p{margin-top:12px;max-width:36em;color:color-mix(in srgb,var(--texto) 80%,transparent)}

.contato{background:var(--primaria);color:var(--sobre-primaria);padding:120px 0 0}
.contato .grande{font-size:clamp(44px,8vw,120px);line-height:.92;letter-spacing:-.045em;font-weight:800;max-width:10em}
.contato .linha{display:flex;align-items:center;gap:24px 32px;flex-wrap:wrap;margin:40px 0 88px}
.contato .linha p{font-size:19px;opacity:.88}
.infos{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:32px;border-top:1px solid color-mix(in srgb,var(--sobre-primaria) 30%,transparent);padding:40px 0 48px}
.infos h3{font-family:var(--f-texto);font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;opacity:.7;margin-bottom:10px}
.infos a{text-underline-offset:3px}
.rodape{background:var(--primaria);color:var(--sobre-primaria);font-size:14px;padding:0 0 36px}
.rodape .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;opacity:.75}

@media (max-width:900px){
  section{padding:80px 0}
  .abertura{grid-template-columns:1fr;min-height:0}
  .abertura .bloco{padding:24px 24px 56px}
  .abertura .conteudo{padding-top:56px}
  .abertura .imagem{min-height:0;aspect-ratio:4/5;order:2}
  .sobre .wrap{grid-template-columns:1fr;gap:40px}
  .sobre .quadro{aspect-ratio:4/3}
  .lista li{grid-template-columns:40px 1fr}
  .lista li p{grid-column:2/3}
  .passos{grid-template-columns:1fr 1fr;row-gap:48px}
  .espaco .cab,.faq .wrap{grid-template-columns:1fr;gap:28px}
  .faq .cab{position:static}
  .blocos{grid-template-columns:1fr}
  .bl{min-height:0}
  .infos{grid-template-columns:1fr 1fr}
  .contato{padding-top:88px}
}
@media (max-width:560px){
  body{font-size:16px}
  .sobre .textos{grid-template-columns:1fr;gap:16px}
  .destaques{grid-template-columns:1fr}
  .destaques li{padding:16px 0;border-bottom:1px solid color-mix(in srgb,var(--texto) 20%,transparent);display:flex;gap:12px;align-items:center}
  .destaques li::before{margin:0}
  .passos{grid-template-columns:1fr}
  .mosaico{grid-template-columns:1fr 1fr;grid-auto-rows:150px}
  .mosaico>:nth-child(n){grid-column:span 1;grid-row:span 1}
  .mosaico>:nth-child(1){grid-column:span 2;grid-row:span 2}
  .mosaico.n4>:nth-child(4){grid-column:span 2}
  .infos{grid-template-columns:1fr}
}`;

const S = {
  abertura: (c, wa) => `<section class="abertura" id="inicio">
<div class="bloco">
<header class="topo">${marcaTopo(c.marca)}<a href="#contato">Contato</a></header>
<div class="conteudo">
<span class="rotulo">${esc(c.marca.profissao)}${c.marca.cidade ? ` · ${esc(c.marca.cidade)}` : ''}</span>
<h1>${esc(c.abertura.frase.replace(/\.$/, ''))}<span class="ponto" aria-hidden="true"></span></h1>
<p class="apoio">${esc(c.abertura.apoio)}</p>
<div class="linha"><a class="btn" href="${wa}">${icone('whatsapp')}${esc(c.abertura.botao)}</a>${c.marca.registro ? `<span class="registro">${esc(c.marca.registro)}</span>` : ''}</div>
</div>
</div>
<div class="imagem">${foto(c.fotos?.retrato, 'Foto de retrato · vertical')}</div>
</section>`,

  sobre: (c) => `<section class="sobre" id="sobre"><div class="wrap">
<div>
<h2 class="h2">${esc(c.sobre.titulo)}</h2>
<div class="textos">${c.sobre.textos.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
${c.sobre.destaques?.length ? `<ul class="destaques">${c.sobre.destaques.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
</div>
<div class="quadro">${foto(c.fotos?.trabalhando, 'Foto atendendo ou trabalhando')}</div>
</div></section>`,

  servicos: (c, wa) => `<section class="servicos" id="servicos"><div class="wrap">
<div class="cab"><div><h2 class="h2">${esc(c.servicos.titulo)}</h2></div><a class="btn" href="${wa}">${icone('whatsapp')}${esc(c.abertura.botao)}</a></div>
<ul class="lista">${c.servicos.itens.map((s) => `<li>${icone(s.icone)}<h3>${esc(s.nome)}</h3><p>${esc(s.linha)}</p></li>`).join('')}</ul>
</div></section>`,

  como: (c) => `<section class="como" id="como-funciona"><div class="wrap">
<div class="cab"><h2 class="h2">${esc(c.como.titulo)}</h2></div>
<ol class="passos" style="--n:${c.como.passos.length}">${c.como.passos.map((p) => `<li><h3>${esc(p.nome)}</h3><p>${esc(p.texto)}</p></li>`).join('')}</ol>
</div></section>`,

  espaco: (c) => {
    const n = Math.min(Math.max(c.espaco.fotos || (c.fotos?.espaco?.length ?? 3), 3), 4);
    const fotos = Array.from({ length: n }, (_, i) => foto(c.fotos?.espaco?.[i], `Foto do espaço ${i + 1} · horizontal`));
    return `<section class="espaco" id="espaco"><div class="wrap">
<div class="cab"><div><h2 class="h2">${esc(c.espaco.titulo)}</h2></div><p>${esc(c.espaco.texto)}</p></div>
<div class="mosaico n${n}">${fotos.map((f) => `<div>${f}</div>`).join('')}</div>
</div></section>`;
  },

  prova: (c) => {
    const p = c.prova; const dep = p.tipo === 'depoimentos';
    const itens = dep
      ? p.depoimentos.map((d, i) => `<figure class="bl depo"><blockquote>“${esc(d.texto)}”</blockquote><figcaption>${esc(d.nome)}</figcaption></figure>`)
      : p.itens.map((i, k) => `<article class="bl"><h3>${esc(i.nome)}</h3><p>${esc(i.texto)}</p></article>`);
    return `<section class="prova" id="${dep ? 'depoimentos' : 'para-quem'}"><div class="wrap">
<div class="cab"><h2 class="h2">${esc(p.titulo)}</h2></div>
<div class="blocos">${itens.join('')}</div>
</div></section>`;
  },

  faq: (c) => `<section class="faq" id="perguntas"><div class="wrap">
<div class="cab"><h2 class="h2">${esc(c.faq.titulo)}</h2></div>
<div>${c.faq.itens.map((q) => `<details><summary>${esc(q.p)}${icone('mais')}</summary><p>${esc(q.r)}</p></details>`).join('')}</div>
</div></section>`,

  contato: (c, wa) => {
    const k = c.contato; const mapa = mapaLink(k);
    const blocos = [
      k.endereco && `<div><h3>Endereço</h3><p>${esc(k.endereco)}${mapa ? `<br><a href="${mapa}" target="_blank" rel="noopener">Ver no mapa</a>` : ''}</p></div>`,
      k.horario?.length && `<div><h3>Horário</h3><p>${k.horario.map(esc).join('<br>')}</p></div>`,
      (k.instagram || k.outros?.length) && `<div><h3>Redes</h3><p>${k.instagram ? `<a href="https://instagram.com/${esc(k.instagram)}" target="_blank" rel="noopener">@${esc(k.instagram)}</a>` : ''}${(k.outros || []).map((o) => `<br><a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.nome)}</a>`).join('')}</p></div>`,
    ].filter(Boolean);
    return `<section class="contato" id="contato"><div class="wrap">
<h2 class="grande">${esc(k.chamada)}</h2>
<div class="linha"><a class="btn" href="${wa}">${icone('whatsapp')}${esc(c.abertura.botao)}</a><p>${esc(k.apoio)}</p></div>
<div class="infos" style="--n:${blocos.length}">${blocos.join('')}</div>
</div></section>`;
  },
};

export function render(c, tema, secoes, extra = '') {
  const wa = esc(waLink(c.whatsapp));
  return `${head(c, tema, CSS)}
<body>
${extra}
<main>
${secoes.map((s) => S[s](c, wa)).join('\n')}
</main>
<footer class="rodape"><div class="wrap"><span>${esc(c.marca.nome)}${c.marca.registro ? ` · ${esc(c.marca.profissao)} · ${esc(c.marca.registro)}` : ''}</span>${rodapeCredito}</div></footer>
<a class="wa-flutuante" href="${wa}" aria-label="Falar no WhatsApp">${icone('whatsapp')}</a>
</body></html>`;
}

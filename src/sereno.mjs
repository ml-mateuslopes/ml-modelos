// Modelo A · Sereno — respiro, foto em janela arredondada, tipografia leve.
import { esc, icone, foto, marcaTopo, waLink, mapaLink, head, rodapeCredito } from './lib.mjs';

export const temaPadrao = {
  primaria: '#3E5C53', fundo: '#F7F3EE', texto: '#1E2926', acento: '#3E5C53', suave: '#ECE5DB',
  fonteTitulo: { familia: 'Fraunces', eixos: 'opsz,wght@9..144,300;9..144,400;9..144,500' },
  fonteTexto: { familia: 'Inter', eixos: 'wght@400;500;600' },
  pesoTitulo: 400,
};

const CSS = `
.topo{padding:22px 0}
.topo .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px}
.logo{height:44px;width:auto}
.logo-nome{font-family:var(--f-titulo);font-size:22px;color:var(--primaria)}
.topo .btn{padding:11px 18px;font-size:15px}
.rotulo{display:block;font-size:17px;font-weight:500;color:color-mix(in srgb,var(--texto) 70%,transparent);margin-bottom:20px}
section{padding:104px 0}
.h2{font-size:clamp(32px,4vw,46px);line-height:1.1;color:var(--primaria);letter-spacing:-.01em}
.lead{font-size:19px;color:color-mix(in srgb,var(--texto) 82%,transparent);max-width:34em}

.abertura{padding:40px 0 104px}
.abertura .wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:72px;align-items:center}
.abertura h1{font-size:clamp(40px,5.6vw,68px);line-height:1.04;letter-spacing:-.02em;color:var(--primaria);font-weight:300}
.abertura .lead{margin:28px 0 36px}
.registro{margin-top:28px;font-size:14px;color:color-mix(in srgb,var(--texto) 65%,transparent)}
.janela{aspect-ratio:4/5;border-radius:999px 999px 28px 28px;overflow:hidden}

.sobre .wrap{display:grid;grid-template-columns:.85fr 1.15fr;gap:80px;align-items:center}
.sobre .quadro{aspect-ratio:1/1;border-radius:28px;overflow:hidden}
.sobre p+p{margin-top:16px}
.sobre .textos{margin:28px 0 32px;max-width:36em}
.destaques{display:flex;flex-wrap:wrap;gap:10px;padding:0;margin:0;list-style:none}
.destaques li{display:flex;align-items:center;gap:8px;background:var(--suave);border-radius:999px;padding:9px 16px;font-size:15px;font-weight:500}
.destaques .ic{width:18px;height:18px;color:var(--primaria)}

.servicos{background:var(--suave)}
.servicos .cab{max-width:36em;margin-bottom:56px}
.grade{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.card{background:var(--fundo);border-radius:24px;padding:32px}
.card .bola{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:var(--suave);color:var(--primaria);margin-bottom:22px}
.card h3{font-size:22px;line-height:1.25;color:var(--primaria);margin-bottom:8px}
.card p{font-size:16px;color:color-mix(in srgb,var(--texto) 78%,transparent)}
.servicos .acao{margin-top:48px}

.como .cab{margin-bottom:56px}
.passos{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:28px;padding:0;margin:0;list-style:none;counter-reset:p}
.passos li{position:relative;padding-top:64px}
.passos li::before{counter-increment:p;content:counter(p);position:absolute;top:0;left:0;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--primaria);display:grid;place-items:center;font-family:var(--f-titulo);font-size:20px;color:var(--primaria);background:var(--fundo);z-index:1}
.passos li::after{content:"";position:absolute;top:22px;left:44px;right:-28px;height:1.5px;background:color-mix(in srgb,var(--primaria) 30%,transparent)}
.passos li:last-child::after{display:none}
.passos h3{font-size:22px;color:var(--primaria);margin-bottom:8px}
.passos p{font-size:16px;color:color-mix(in srgb,var(--texto) 78%,transparent)}

.espaco .cab{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:end;margin-bottom:48px}
.galeria{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:16px}
.galeria>*{aspect-ratio:4/3;border-radius:20px;overflow:hidden}
.galeria>*:first-child{border-top-left-radius:120px}

.prova{background:var(--suave)}
.prova .cab{margin-bottom:48px}
.perfis{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.perfil{background:var(--fundo);border-radius:24px;padding:32px}
.perfil::before{content:"";display:block;width:10px;height:10px;border-radius:50%;background:var(--primaria);margin-bottom:20px}
.perfil h3{font-size:22px;color:var(--primaria);margin-bottom:10px}
.depo{margin:0;background:var(--fundo);border-radius:24px;padding:32px}
.depo blockquote{margin:0 0 18px;font-family:var(--f-titulo);font-size:21px;line-height:1.4;color:var(--primaria)}
.depo figcaption{font-size:15px;font-weight:600}

.faq .wrap{display:grid;grid-template-columns:.8fr 1.2fr;gap:72px}
.faq details{border-bottom:1px solid color-mix(in srgb,var(--primaria) 22%,transparent);padding:22px 0}
.faq summary{display:flex;justify-content:space-between;gap:16px;font-weight:600;font-size:18px}
.faq summary .ic{color:var(--primaria);transition:transform .2s}
.faq details[open] summary .ic{transform:rotate(45deg)}
.faq details p{margin-top:12px;color:color-mix(in srgb,var(--texto) 80%,transparent)}

.contato{padding:0 0 104px}
.painel{background:var(--primaria);color:var(--sobre-primaria);border-radius:36px;padding:72px;display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
.painel .h2{color:inherit}
.painel .lead{color:inherit;opacity:.85;margin:18px 0 32px}
.painel .btn{background:var(--fundo);color:var(--primaria)}
.infos{list-style:none;margin:0;padding:0;display:grid;gap:22px}
.infos li{display:flex;gap:14px;align-items:flex-start}
.infos .ic{margin-top:2px;opacity:.85}
.infos a{text-decoration-thickness:1px;text-underline-offset:3px}
.rodape{padding:28px 0 40px;font-size:14px;color:color-mix(in srgb,var(--texto) 65%,transparent)}
.rodape .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}

@media (max-width:900px){
  section{padding:72px 0}
  .abertura .wrap,.sobre .wrap,.espaco .cab,.faq .wrap,.painel{grid-template-columns:1fr;gap:40px}
  .abertura{padding:16px 0 72px}
  .abertura .janela{max-width:420px;order:-1}
  .grade,.perfis{grid-template-columns:1fr 1fr}
  .passos{grid-template-columns:1fr 1fr;row-gap:40px}
  .passos li::after{display:none}
  .galeria{grid-template-columns:1fr 1fr}
  .painel{padding:48px 32px;border-radius:28px}
  .contato{padding-bottom:72px}
}
@media (max-width:560px){
  body{font-size:16px}
  .topo .btn{display:none}
  .grade,.perfis,.passos{grid-template-columns:1fr}
  .abertura .janela{max-width:none;aspect-ratio:1/1;border-radius:999px 999px 24px 24px}
  .card,.perfil{padding:26px}
}`;

const S = {
  abertura: (c, wa) => `<section class="abertura" id="inicio"><div class="wrap">
<div>
<span class="rotulo">${esc(c.marca.profissao)}${c.marca.cidade ? ` · ${esc(c.marca.cidade)}` : ''}</span>
<h1>${esc(c.abertura.frase)}</h1>
<p class="lead">${esc(c.abertura.apoio)}</p>
<a class="btn" href="${wa}">${icone('whatsapp')}${esc(c.abertura.botao)}</a>
${c.marca.registro ? `<p class="registro">${esc(c.marca.nome)} · ${esc(c.marca.registro)}</p>` : ''}
</div>
<div class="janela">${foto(c.fotos?.retrato, 'Foto de retrato · vertical')}</div>
</div></section>`,

  sobre: (c) => `<section class="sobre" id="sobre"><div class="wrap">
<div class="quadro">${foto(c.fotos?.trabalhando, 'Foto atendendo ou trabalhando')}</div>
<div>
<h2 class="h2">${esc(c.sobre.titulo)}</h2>
<div class="textos lead">${c.sobre.textos.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
${c.sobre.destaques?.length ? `<ul class="destaques">${c.sobre.destaques.map((d) => `<li>${icone('check')}${esc(d)}</li>`).join('')}</ul>` : ''}
</div>
</div></section>`,

  servicos: (c, wa) => `<section class="servicos" id="servicos"><div class="wrap">
<div class="cab"><h2 class="h2">${esc(c.servicos.titulo)}</h2></div>
<div class="grade">${c.servicos.itens.map((s) => `<article class="card"><div class="bola">${icone(s.icone)}</div><h3>${esc(s.nome)}</h3><p>${esc(s.linha)}</p></article>`).join('')}</div>
<div class="acao"><a class="btn" href="${wa}">${icone('whatsapp')}${esc(c.abertura.botao)}</a></div>
</div></section>`,

  como: (c) => `<section class="como" id="como-funciona"><div class="wrap">
<div class="cab"><h2 class="h2">${esc(c.como.titulo)}</h2></div>
<ol class="passos" style="--n:${c.como.passos.length}">${c.como.passos.map((p) => `<li><h3>${esc(p.nome)}</h3><p>${esc(p.texto)}</p></li>`).join('')}</ol>
</div></section>`,

  espaco: (c) => {
    const n = Math.min(Math.max(c.espaco.fotos || (c.fotos?.espaco?.length ?? 3), 3), 4);
    const fotos = Array.from({ length: n }, (_, i) => foto(c.fotos?.espaco?.[i], `Foto do espaço ${i + 1} · horizontal`));
    return `<section class="espaco" id="espaco"><div class="wrap">
<div class="cab"><div><h2 class="h2">${esc(c.espaco.titulo)}</h2></div><p class="lead">${esc(c.espaco.texto)}</p></div>
<div class="galeria" style="--n:${n}">${fotos.map((f) => `<div>${f}</div>`).join('')}</div>
</div></section>`;
  },

  prova: (c) => {
    const p = c.prova;
    const corpo = p.tipo === 'depoimentos'
      ? `<div class="perfis">${p.depoimentos.map((d) => `<figure class="depo"><blockquote>“${esc(d.texto)}”</blockquote><figcaption>${esc(d.nome)}</figcaption></figure>`).join('')}</div>`
      : `<div class="perfis">${p.itens.map((i) => `<article class="perfil"><h3>${esc(i.nome)}</h3><p>${esc(i.texto)}</p></article>`).join('')}</div>`;
    return `<section class="prova" id="${p.tipo === 'depoimentos' ? 'depoimentos' : 'para-quem'}"><div class="wrap">
<div class="cab"><h2 class="h2">${esc(p.titulo)}</h2></div>${corpo}
</div></section>`;
  },

  faq: (c) => `<section class="faq" id="perguntas"><div class="wrap">
<div><h2 class="h2">${esc(c.faq.titulo)}</h2></div>
<div>${c.faq.itens.map((q) => `<details><summary>${esc(q.p)}${icone('mais')}</summary><p>${esc(q.r)}</p></details>`).join('')}</div>
</div></section>`,

  contato: (c, wa) => {
    const k = c.contato; const mapa = mapaLink(k);
    return `<section class="contato" id="contato"><div class="wrap"><div class="painel">
<div><h2 class="h2">${esc(k.chamada)}</h2><p class="lead">${esc(k.apoio)}</p><a class="btn" href="${wa}">${icone('whatsapp')}${esc(c.abertura.botao)}</a></div>
<ul class="infos">
${k.endereco ? `<li>${icone('pin')}<span>${esc(k.endereco)}${mapa ? `<br><a href="${mapa}" target="_blank" rel="noopener">Ver no mapa</a>` : ''}</span></li>` : ''}
${k.horario?.length ? `<li>${icone('relogio')}<span>${k.horario.map(esc).join('<br>')}</span></li>` : ''}
${k.instagram ? `<li>${icone('instagram')}<a href="https://instagram.com/${esc(k.instagram)}" target="_blank" rel="noopener">@${esc(k.instagram)}</a></li>` : ''}
${(k.outros || []).map((o) => `<li>${icone('link')}<a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(o.nome)}</a></li>`).join('')}
</ul>
</div></div></section>`;
  },
};

export function render(c, tema, secoes, extra = '') {
  const wa = esc(waLink(c.whatsapp));
  return `${head(c, tema, CSS)}
<body>
${extra}
<header class="topo"><div class="wrap">${marcaTopo(c.marca)}<a class="btn" href="${wa}">${icone('whatsapp')}Agendar</a></div></header>
<main>
${secoes.map((s) => S[s](c, wa)).join('\n')}
</main>
<footer class="rodape"><div class="wrap"><span>${esc(c.marca.nome)}${c.marca.registro ? ` · ${esc(c.marca.profissao)} · ${esc(c.marca.registro)}` : ''}</span>${rodapeCredito}</div></footer>
<a class="wa-flutuante" href="${wa}" aria-label="Falar no WhatsApp">${icone('whatsapp')}</a>
</body></html>`;
}

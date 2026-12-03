# ml. · Modelos de landing page

Dois modelos (A · Sereno e B · Marcante), cada um em três pacotes (Start, Essencial, Completa). Mesmas seções e mesma ordem do POP · Landing page v03, seção 7. Modo Assinatura: cores, fontes, logo e fotos do cliente.

No ar em https://modelos.mateuslopes.com.br (projeto Pages ml-modelos, conta Cloudflare da ml.). O Cloudflare roda `npm run build` e publica a pasta `dist`.

## Prévias
    node build.mjs exemplo        # gera dist/ com as 6 prévias, a página de escolha e o Monte sua prévia

## Página de cliente
    node build.mjs cliente conteudo.json sereno essencial tema.json saida/

- conteudo.json: mesmo formato de conteudo/exemplo.json (sem "exemplo": true). Fotos em "fotos": {"retrato","trabalhando","espaco":[...]}, caminhos relativos à pasta de saída.
- tema.json (opcional): sobrescreve o tema padrão do modelo: primaria, fundo, texto, acento, suave, fonteTitulo {familia, eixos}, fonteTexto, pesoTitulo, cssExtra. Para montar a partir das 2 cores e da fonte escolhidas pelo cliente, use derivarTema (src/estilos.mjs).
- O gerador avisa no terminal se algum contraste ficar abaixo de 4,5:1. A cor do texto sobre a primária e sobre o botão é escolhida sozinha (branco ou escuro).
- Depoimentos: "prova": {"tipo":"depoimentos","titulo":"...","depoimentos":[{"texto","nome"}]}. Só reais e autorizados.
- Sem número de WhatsApp, os botões levam a #contato.

## Monte sua prévia (/montar)
Roda inteiro no navegador do visitante. Fotos e logo viram endereços temporários (URL.createObjectURL) e nunca são enviados nem guardados. Textos de exemplo por área em src/profissoes.mjs.

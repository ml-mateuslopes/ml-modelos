// Textos de exemplo por área, usados no "Monte sua prévia".
// Tudo fictício: servem só para mostrar o desenho. Na página real, os textos saem do formulário.

const COMO_PADRAO = [
  { nome: 'Você me chama', texto: 'Pelo WhatsApp. Eu respondo e encontramos um horário.' },
  { nome: 'Primeira conversa', texto: 'Entendo o que você precisa, com calma e sem pressa.' },
  { nome: 'Plano combinado', texto: 'Você sabe o que vamos fazer, quanto tempo leva e quanto custa.' },
  { nome: 'Atendimento', texto: 'Acompanho cada etapa e ajusto o que for preciso.' },
];

export const AREAS = {
  odontologia: {
    rotulo: 'Odontologia', profissao: 'Cirurgiã-dentista', registro: 'CRO-UF 00000',
    frase: 'Um sorriso cuidado com calma e atenção.',
    apoio: 'Atendo adultos e famílias, da limpeza ao tratamento completo, explicando cada etapa antes de começar.',
    destaques: ['Consulta sem pressa', 'Plano explicado por escrito', 'Equipamentos esterilizados'],
    servicos: [
      ['sorriso', 'Clínica geral', 'Consultas, limpeza e prevenção.'],
      ['dente', 'Restaurações', 'Tratamento de cáries com acabamento natural.'],
      ['brilho', 'Clareamento', 'No consultório ou com moldeira para casa.'],
      ['escudo', 'Canal', 'Tratamento para salvar o dente, com conforto.'],
      ['estrela', 'Lentes e facetas', 'Ajustes de forma e cor do sorriso.'],
      ['pessoa', 'Odontopediatria', 'Atendimento acolhedor para crianças.'],
    ],
    paraquem: [
      ['Quem tem medo de dentista', 'E quer ser atendido com paciência, sem surpresas.'],
      ['Quem quer cuidar da família', 'Adultos e crianças no mesmo consultório.'],
      ['Quem quer mudar o sorriso', 'Com um plano claro, do começo ao fim.'],
    ],
    faq: [
      ['Atende plano odontológico?', 'Exemplo de resposta: atendo particular e emito recibo para reembolso.'],
      ['Quanto tempo dura a consulta?', 'Exemplo: cerca de 50 minutos na primeira consulta.'],
      ['Atende crianças?', 'Exemplo: sim, a partir dos 3 anos.'],
      ['Clareamento dói?', 'Exemplo: pode dar sensibilidade leve, que passa em poucos dias.'],
      ['Como agendo?', 'Pelo botão de WhatsApp desta página.'],
    ],
  },
  psicologia: {
    rotulo: 'Psicologia', profissao: 'Psicóloga', registro: 'CRP 00/00000',
    frase: 'Um espaço seguro para falar sobre o que pesa.',
    apoio: 'Atendo adultos em terapia individual, presencial ou online, no seu ritmo.',
    destaques: ['Sessões de 50 minutos', 'Presencial e online', 'Sigilo profissional'],
    servicos: [
      ['chat', 'Terapia individual', 'Para adultos, presencial ou online.'],
      ['coracao', 'Ansiedade', 'Entender e lidar com a preocupação constante.'],
      ['folha', 'Autoconhecimento', 'Olhar para a própria história com cuidado.'],
      ['pessoa', 'Relacionamentos', 'Família, casal e vínculos do dia a dia.'],
      ['calendario', 'Fases de mudança', 'Carreira, maternidade, luto e recomeços.'],
      ['casa', 'Atendimento online', 'De onde você estiver, com a mesma atenção.'],
    ],
    paraquem: [
      ['Quem sente que está no limite', 'E quer um espaço para organizar o que sente.'],
      ['Quem está passando por mudanças', 'Trabalho, família ou uma nova fase da vida.'],
      ['Quem quer se conhecer melhor', 'Sem precisar de uma crise para começar.'],
    ],
    faq: [
      ['Como funciona a primeira sessão?', 'Exemplo: conversamos sobre o que te trouxe e como posso ajudar.'],
      ['Atende online?', 'Exemplo: sim, por videochamada, com o mesmo sigilo.'],
      ['Com que frequência são as sessões?', 'Exemplo: em geral, uma vez por semana.'],
      ['Atende plano de saúde?', 'Exemplo: atendo particular e emito recibo para reembolso.'],
      ['Como agendo?', 'Pelo botão de WhatsApp desta página.'],
    ],
  },
  nutricao: {
    rotulo: 'Nutrição', profissao: 'Nutricionista', registro: 'CRN-0 00000',
    frase: 'Comer bem sem dieta impossível.',
    apoio: 'Monto planos alimentares que cabem na sua rotina, no seu gosto e no seu bolso.',
    destaques: ['Plano feito para você', 'Retorno combinado', 'Atendimento online'],
    servicos: [
      ['maca', 'Reeducação alimentar', 'Mudanças possíveis, uma de cada vez.'],
      ['atividade', 'Nutrição esportiva', 'Alimentação para treinar e render melhor.'],
      ['coracao', 'Saúde e exames', 'Acompanhamento com base nos seus exames.'],
      ['pessoa', 'Gestantes', 'Cuidado com a alimentação na gestação.'],
      ['folha', 'Alimentação vegetariana', 'Equilíbrio sem carne, com variedade.'],
      ['casa', 'Consulta online', 'De onde você estiver, com o mesmo cuidado.'],
    ],
    paraquem: [
      ['Quem já tentou várias dietas', 'E quer algo que dure de verdade.'],
      ['Quem treina', 'E quer comer para ter energia e resultado.'],
      ['Quem quer cuidar da saúde', 'Com orientação a partir dos exames.'],
    ],
    faq: [
      ['Preciso levar exames?', 'Exemplo: se tiver, traga. Se não, eu peço os necessários.'],
      ['O plano tem cardápio pronto?', 'Exemplo: sim, com opções de troca para cada refeição.'],
      ['De quanto em quanto tempo é o retorno?', 'Exemplo: em geral, a cada 30 dias.'],
      ['Atende online?', 'Exemplo: sim, por videochamada.'],
      ['Como agendo?', 'Pelo botão de WhatsApp desta página.'],
    ],
  },
  fisioterapia: {
    rotulo: 'Fisioterapia', profissao: 'Fisioterapeuta', registro: 'CREFITO-0 000000-F',
    frase: 'Fisioterapia para voltar a se mexer sem dor.',
    apoio: 'Atendo adultos e idosos com dor nas costas, no joelho e no ombro, com um plano feito para a sua rotina.',
    destaques: ['Atendimento individual', 'Sessões de 50 minutos', 'Exercícios para fazer em casa'],
    servicos: [
      ['atividade', 'Fisioterapia ortopédica', 'Dores e lesões em músculos, articulações e tendões.'],
      ['coluna', 'Dor na coluna', 'Lombar, cervical e postura no dia a dia.'],
      ['escudo', 'Reabilitação pós-cirúrgica', 'Retomada segura depois de cirurgias ortopédicas.'],
      ['folha', 'Pilates clínico', 'Força e mobilidade com exercícios orientados.'],
      ['pessoa', 'Fisioterapia para idosos', 'Equilíbrio, prevenção de quedas e autonomia.'],
      ['casa', 'Atendimento em casa', 'Para quem tem dificuldade de se deslocar.'],
    ],
    paraquem: [
      ['Quem convive com dor', 'Nas costas, no pescoço ou nas articulações.'],
      ['Quem passou por cirurgia', 'E quer voltar à rotina com segurança e orientação.'],
      ['Quem quer envelhecer bem', 'Com equilíbrio, força e autonomia para fazer o que gosta.'],
    ],
    faq: [
      ['Preciso de pedido médico?', 'Exemplo: não é obrigatório. Se tiver, traga na avaliação.'],
      ['Atende plano de saúde?', 'Exemplo: atendo particular e emito recibo para reembolso.'],
      ['Quanto tempo dura a sessão?', 'Exemplo: cerca de 50 minutos, sempre individual.'],
      ['Atende em casa?', 'Exemplo: sim, para quem tem dificuldade de se deslocar.'],
      ['Como agendo?', 'Pelo botão de WhatsApp desta página.'],
    ],
  },
  estetica: {
    rotulo: 'Estética e beleza', profissao: 'Esteticista', registro: '',
    frase: 'Cuidado com a pele, do jeito que ela pede.',
    apoio: 'Faço uma avaliação antes de qualquer procedimento e indico só o que faz sentido para você.',
    destaques: ['Avaliação antes de tudo', 'Produtos profissionais', 'Ambiente reservado'],
    servicos: [
      ['brilho', 'Limpeza de pele', 'Profunda, com extração e hidratação.'],
      ['folha', 'Peeling', 'Renovação da pele com acompanhamento.'],
      ['estrela', 'Design de sobrancelhas', 'Formato pensado para o seu rosto.'],
      ['coracao', 'Massagem relaxante', 'Uma pausa de verdade na rotina.'],
      ['atividade', 'Drenagem linfática', 'Leveza e bem-estar.'],
      ['calendario', 'Pacotes mensais', 'Cuidado contínuo com horário garantido.'],
    ],
    paraquem: [
      ['Quem quer começar a cuidar da pele', 'E não sabe por onde começar.'],
      ['Quem quer um momento só seu', 'Com calma, conforto e atenção.'],
      ['Quem quer resultado com segurança', 'Com avaliação e orientação antes.'],
    ],
    faq: [
      ['Preciso de avaliação antes?', 'Exemplo: sim, faço na primeira visita, sem compromisso.'],
      ['Quanto tempo dura uma limpeza de pele?', 'Exemplo: cerca de 1 hora e 30 minutos.'],
      ['Tem pacotes?', 'Exemplo: sim, com sessões mensais.'],
      ['Quais formas de pagamento?', 'Exemplo: Pix e cartão.'],
      ['Como agendo?', 'Pelo botão de WhatsApp desta página.'],
    ],
  },
  advocacia: {
    rotulo: 'Advocacia', profissao: 'Advogada', registro: 'OAB/UF 000.000',
    frase: 'Orientação jurídica clara, sem juridiquês.',
    apoio: 'Atendo pessoas e pequenos negócios, explicando cada passo do seu caso em linguagem simples.',
    destaques: ['Atendimento com hora marcada', 'Presencial e online', 'Retorno combinado'],
    servicos: [
      ['pessoa', 'Direito de família', 'Divórcio, guarda, pensão e inventário.'],
      ['documento', 'Contratos', 'Elaboração e revisão, para evitar problemas depois.'],
      ['balanca', 'Direito do consumidor', 'Cobranças indevidas e problemas com compras.'],
      ['casa', 'Imóveis', 'Compra, venda, aluguel e regularização.'],
      ['escudo', 'Direito trabalhista', 'Orientação sobre direitos e deveres no trabalho.'],
      ['chat', 'Consultoria', 'Uma conversa para entender suas opções.'],
    ],
    paraquem: [
      ['Quem precisa entender um problema', 'E quer saber, com clareza, quais são as opções.'],
      ['Quem vai assinar algo importante', 'E quer revisar antes de se comprometer.'],
      ['Pequenos negócios', 'Que precisam de apoio jurídico no dia a dia.'],
    ],
    faq: [
      ['A primeira consulta é paga?', 'Exemplo de resposta: explico as condições ao agendar.'],
      ['Atende online?', 'Exemplo: sim, por videochamada.'],
      ['Quanto tempo demora um processo?', 'Exemplo: depende do caso. Explico na consulta.'],
      ['Que documentos devo levar?', 'Exemplo: envio a lista depois do agendamento.'],
      ['Como agendo?', 'Pelo botão de WhatsApp desta página.'],
    ],
  },
  outra: {
    rotulo: 'Outra área', profissao: '', registro: '',
    frase: 'Um atendimento feito com atenção a cada detalhe.',
    apoio: 'Explico tudo antes de começar e combino com você cada etapa do trabalho.',
    destaques: ['Atendimento com hora marcada', 'Presencial e online', 'Retorno combinado'],
    servicos: [
      ['estrela', 'Serviço principal', 'Uma linha curta explicando o serviço.'],
      ['chat', 'Consultoria', 'Uma conversa para entender o que você precisa.'],
      ['calendario', 'Atendimento agendado', 'Horário combinado, sem espera.'],
      ['casa', 'Atendimento online', 'De onde você estiver.'],
      ['escudo', 'Acompanhamento', 'Suporte depois do serviço.'],
      ['pessoa', 'Para empresas', 'Condições para pequenos negócios.'],
    ],
    paraquem: [
      ['Quem está começando', 'E quer orientação desde o primeiro passo.'],
      ['Quem já tentou outras opções', 'E quer um atendimento mais próximo.'],
      ['Pequenos negócios', 'Que precisam de um serviço confiável.'],
    ],
    faq: [
      ['Como funciona o primeiro atendimento?', 'Exemplo de resposta curta.'],
      ['Atende online?', 'Exemplo de resposta curta.'],
      ['Quais formas de pagamento?', 'Exemplo de resposta curta.'],
      ['Quanto tempo leva?', 'Exemplo de resposta curta.'],
      ['Como agendo?', 'Pelo botão de WhatsApp desta página.'],
    ],
  },
};

const primeiroNome = (n) => (n || '').trim().split(/\s+/)[0] || '';

// Monta o conteúdo completo (formato de conteudo/exemplo.json) a partir do que o visitante preencheu.
export function conteudoPrevia({ nome, area, profissao, whatsapp, logo, fotos }) {
  const a = AREAS[area] || AREAS.outra;
  const nm = (nome || '').trim() || 'Seu nome';
  const prof = (profissao || '').trim() || (area && area !== 'outra' ? a.rotulo : 'Sua profissão');
  return {
    exemplo: true,
    meta: { titulo: `${nm} · ${prof}`, descricao: a.apoio, url: '' },
    marca: { nome: nm, profissao: prof, registro: a.registro ? `${a.registro} (exemplo)` : '', logo: logo || '', cidade: '' },
    whatsapp: { numero: whatsapp || '', mensagem: 'Olá! Vi sua página.' },
    fotos: fotos || {},
    abertura: { frase: a.frase, apoio: a.apoio, botao: 'Chamar no WhatsApp' },
    sobre: {
      titulo: `Prazer, eu sou ${primeiroNome(nm) === 'Seu' ? 'você' : primeiroNome(nm)}.`,
      textos: [
        'Este é um texto de exemplo. Na sua página, eu escrevo aqui a sua trajetória e o seu jeito de atender, a partir das suas respostas no formulário.',
        'Duas ou três frases curtas, na sua voz, para quem chega sentir que já te conhece um pouco.',
      ],
      destaques: a.destaques,
    },
    servicos: { titulo: 'Como posso te ajudar', itens: a.servicos.map(([icone, nome, linha]) => ({ icone, nome, linha })) },
    como: { titulo: 'Como funciona o atendimento', passos: COMO_PADRAO },
    espaco: { titulo: 'Um espaço para você ficar à vontade', texto: 'Texto de exemplo sobre o seu espaço: conforto, acessibilidade, estacionamento ou o que ele tiver de especial.', fotos: 4 },
    prova: { tipo: 'paraquem', titulo: 'Para quem é', itens: a.paraquem.map(([nome, texto]) => ({ nome, texto })), depoimentos: [] },
    faq: { titulo: 'Perguntas frequentes', itens: a.faq.map(([p, r]) => ({ p, r })) },
    contato: {
      chamada: 'Vamos conversar?',
      apoio: 'Me chame no WhatsApp. Eu respondo assim que puder.',
      endereco: 'Seu endereço aparece aqui',
      mapa: '#contato',
      horario: ['Seus dias e horários aparecem aqui'],
      instagram: 'seuinstagram',
      outros: [],
    },
  };
}

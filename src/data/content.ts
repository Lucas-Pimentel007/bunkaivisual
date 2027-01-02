export const CHECKOUT_URLS = {
  basico: 'https://app.zuptos.com.br/checkout/50d8ed1cb0265b5c',
  completo: 'https://app.zuptos.com.br/checkout/508d9397a8102bbd',
  popupCompleto: 'https://app.zuptos.com.br/checkout/9523badb15f26d3f',
} as const;

export const IMAGES = {
  heroMockup: '/images/hero-640.webp',
  heroMockupSrcSet: '/images/hero-480.webp 480w, /images/hero-640.webp 640w, /images/hero-1080.webp 1080w',
  fichaDestaque: '/images/ficha-01-800.webp',
  fichaDestaqueSrcSet: '/images/ficha-01-480.webp 480w, /images/ficha-01-800.webp 800w',
  alunoDojo: '/images/aluno-800.webp',
  alunoDojoSrcSet: '/images/aluno-480.webp 480w, /images/aluno-800.webp 800w',
  planoBasico: '/images/aluno-800.webp',
  planoBasicoSrcSet: '/images/aluno-480.webp 480w, /images/aluno-800.webp 800w',
  planoCompleto: '/images/hero-640.webp',
  planoCompletoSrcSet: '/images/hero-480.webp 480w, /images/hero-640.webp 640w, /images/hero-1080.webp 1080w',
  garantiaSelo: '/images/garantia-200.webp',
} as const;

export interface FichaItem {
  id: number;
  src: string;
  srcSet: string;
  lightboxSrc: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

export const CARROSSEL_FICHAS: FichaItem[] = [
  {
    id: 1,
    src: '/images/ficha-01-360.webp',
    srcSet: '/images/ficha-01-360.webp 360w, /images/ficha-01-480.webp 480w',
    lightboxSrc: '/images/ficha-01-800.webp',
    alt: 'Ficha de bunkai visual Goju-Ryu número 1',
    label: 'Ficha 01',
    width: 360,
    height: 509,
  },
  {
    id: 2,
    src: '/images/ficha-02-360.webp',
    srcSet: '/images/ficha-02-360.webp 360w, /images/ficha-02-480.webp 480w',
    lightboxSrc: '/images/ficha-02-480.webp',
    alt: 'Ficha de bunkai visual Goju-Ryu número 2',
    label: 'Ficha 02',
    width: 360,
    height: 509,
  },
  {
    id: 3,
    src: '/images/ficha-03-360.webp',
    srcSet: '/images/ficha-03-360.webp 360w, /images/ficha-03-480.webp 480w',
    lightboxSrc: '/images/ficha-03-480.webp',
    alt: 'Ficha de bunkai visual Goju-Ryu número 3',
    label: 'Ficha 03',
    width: 360,
    height: 509,
  },
  {
    id: 4,
    src: '/images/ficha-04-360.webp',
    srcSet: '/images/ficha-04-360.webp 360w, /images/ficha-04-480.webp 480w',
    lightboxSrc: '/images/ficha-04-480.webp',
    alt: 'Ficha de bunkai visual Goju-Ryu número 4',
    label: 'Ficha 04',
    width: 360,
    height: 509,
  },
  {
    id: 5,
    src: '/images/ficha-05-360.webp',
    srcSet: '/images/ficha-05-360.webp 360w, /images/ficha-05-480.webp 480w',
    lightboxSrc: '/images/ficha-05-480.webp',
    alt: 'Ficha de bunkai visual Goju-Ryu número 5',
    label: 'Ficha 05',
    width: 360,
    height: 509,
  },
  {
    id: 6,
    src: '/images/ficha-06-360.webp',
    srcSet: '/images/ficha-06-360.webp 360w, /images/ficha-06-480.webp 480w',
    lightboxSrc: '/images/ficha-06-480.webp',
    alt: 'Ficha de bunkai visual Goju-Ryu número 6',
    label: 'Ficha 06',
    width: 360,
    height: 509,
  },
  {
    id: 7,
    src: '/images/ficha-07-360.webp',
    srcSet: '/images/ficha-07-360.webp 360w, /images/ficha-07-480.webp 480w',
    lightboxSrc: '/images/ficha-07-480.webp',
    alt: 'Ficha de bunkai visual Goju-Ryu número 7',
    label: 'Ficha 07',
    width: 360,
    height: 509,
  },
  {
    id: 8,
    src: '/images/ficha-08-360.webp',
    srcSet: '/images/ficha-08-360.webp 360w, /images/ficha-08-480.webp 480w',
    lightboxSrc: '/images/ficha-08-480.webp',
    alt: 'Ficha de bunkai visual Goju-Ryu número 8',
    label: 'Ficha 08',
    width: 360,
    height: 509,
  },
];

export const HERO_CHECKS: string[] = [
  'Os 12 katas Goju-Ryu, do Sanchin ao Suparinpei',
  'Kata e aplicação lado a lado em cada ficha',
  'Organizado por nível: iniciante ao dan',
  'Versão celular e A4 para imprimir',
  'Acesso imediato e vitalício',
];

export const TRANSFORMACAO_CHECKS: string[] = [
  'Responda na banca "para que serve esse movimento?" sem travar',
  'Faça o kata com intenção, com um atacante na cabeça em cada defesa e cada golpe',
  'Decore a sequência mais rápido, porque cada movimento passa a ter um motivo',
  'Veja o kata funcionar contra pegada no pulso, agarrão e soco',
  'Estude em casa sem procurar vídeo de bunkai em francês e inglês no YouTube',
];

export const RECEBER_CHECKS: string[] = [
  '120 aplicações de bunkai desenhadas passo a passo',
  'Todos os 12 katas Goju-Ryu, do Sanchin ao Suparinpei',
  'Cada movimento no kata e contra o atacante, lado a lado',
  'O ATAQUE, a RESPOSTA e o ERRO que faz a defesa falhar em cada ficha',
  'Katas organizados por nível: iniciante, intermediário, avançado e dan',
  'Versão vertical otimizada para estudar no celular em qualquer lugar',
  'Versão A4 em alta resolução pronta para imprimir e levar ao dojo',
  'Índice visual rápido para achar qualquer kata e aplicação em segundos',
  'Checklist prático de estudo para acompanhar sua evolução nos 12 katas',
  'Bônus Defesa Pessoal do Goju-Ryu com 12 situações reais (no Completo)',
  'Bônus 12 Roteiros de Bunkai em Dupla para treinar com parceiro (no Completo)',
  'Bônus Simulado da Banca com perguntas e respostas curtas (no Completo)',
  'Bônus Mapa do Kata (Embusen) com a numeração de cada aplicação (no Completo)',
  'Bônus Certificado de Conclusão personalizado com seu nome (no Completo)',
  'Acesso imediato no e-mail, vitalício e sem mensalidades',
];

export interface MaterialCardItem {
  id: number;
  icon: 'columns' | 'book' | 'target' | 'layers' | 'smartphone' | 'clipboard';
  title: string;
  description: string;
  tag?: string;
}

export const MATERIAL_CARDS: MaterialCardItem[] = [
  {
    id: 1,
    icon: 'columns',
    title: 'Fichas de bunkai lado a lado',
    description: 'O movimento como você faz no kata e a mesma técnica contra o atacante, em dois quadros.',
  },
  {
    id: 2,
    icon: 'book',
    title: 'Os 12 katas Goju-Ryu',
    description: 'Sanchin, Tensho, Gekisai Dai Ichi e Ni, Saifa, Seiunchin, Shisochin, Sanseru, Sepai, Kururunfa, Seisan e Suparinpei.',
  },
  {
    id: 3,
    icon: 'target',
    title: 'Ataque, resposta e erro',
    description: 'Em cada ficha: o que o atacante fez, o que você faz e o erro que faz a defesa falhar.',
  },
  {
    id: 4,
    icon: 'layers',
    title: 'Organizado por nível',
    description: 'Do iniciante ao dan, na ordem em que os katas são cobrados.',
  },
  {
    id: 5,
    icon: 'smartphone',
    title: 'Celular e A4',
    description: 'Consulte no celular ou imprima e leve a ficha ao dojo.',
  },
  {
    id: 6,
    icon: 'clipboard',
    title: 'Simulado da banca',
    description: 'As perguntas "para que serve esse movimento?" com a resposta curta para falar no exame.',
    tag: 'Bônus do Completo',
  },
];

export interface AudienceItem {
  id: number;
  title: string;
  description: string;
}

export const PARA_QUEM_CARDS: AudienceItem[] = [
  {
    id: 1,
    title: 'Responder o bunkai na banca',
    description: 'Você vai ser perguntado no exame e quer ter a resposta de cada movimento do seu kata.',
  },
  {
    id: 2,
    title: 'Entender o kata que você já treina',
    description: 'Pare de repetir a sequência sem saber o que cada defesa e cada golpe resolvem.',
  },
  {
    id: 3,
    title: 'Usar o karatê na defesa pessoal',
    description: 'Veja o trecho do kata que responde a uma pegada no pulso, a um agarrão e a um soco.',
  },
  {
    id: 4,
    title: 'Treinar bunkai com um parceiro',
    description: 'Leve a ficha para o dojo e treine a aplicação em dupla, do lento ao ritmo real.',
  },
  {
    id: 5,
    title: 'Voltar a treinar com outra cabeça',
    description: 'Retome os katas que você aprendeu anos atrás, agora sabendo para que serve cada movimento.',
  },
  {
    id: 6,
    title: 'Explicar melhor para os seus alunos',
    description: 'Se você é faixa preta ou instrutor, mostre cada aplicação com a ficha na mão.',
  },
];

export interface BonusItem {
  number: number;
  title: string;
  description: string;
  image: string;
  srcSet: string;
  checks: string[];
  value: string;
}

export const BONUS_ITEMS: BonusItem[] = [
  {
    number: 1,
    title: 'Defesa Pessoal do Goju-Ryu',
    description: '12 situações reais e o trecho do kata que responde a cada uma.',
    image: '/images/bonus-1-600.webp',
    srcSet: '/images/bonus-1-400.webp 400w, /images/bonus-1-600.webp 600w',
    checks: [
      'Situações de pegada no pulso, agarrão e soco',
      'Ligação direta com o trecho exato do kata',
      'Pronto para consultar no celular ou imprimir',
    ],
    value: 'R$47',
  },
  {
    number: 2,
    title: 'Bunkai em Dupla: 12 Roteiros',
    description: 'Um roteiro pronto por kata para treinar a aplicação com um parceiro no dojo.',
    image: '/images/bonus-2-600.webp',
    srcSet: '/images/bonus-2-400.webp 400w, /images/bonus-2-600.webp 600w',
    checks: [
      '1 roteiro estruturado para cada um dos 12 katas',
      'Progressão do ritmo lento até a execução real',
      'Ideal para levar impresso para o treino no dojo',
    ],
    value: 'R$37',
  },
  {
    number: 3,
    title: 'Simulado da Banca de Bunkai',
    description: 'As perguntas "para que serve esse movimento?" separadas por nível, com a resposta curta para falar na banca.',
    image: '/images/bonus-3-600.webp',
    srcSet: '/images/bonus-3-400.webp 400w, /images/bonus-3-600.webp 600w',
    checks: [
      'Perguntas organizadas do iniciante ao dan',
      'Respostas curtas e objetivas para o exame',
      'Treine explicando cada movimento sem travar',
    ],
    value: 'R$29',
  },
  {
    number: 4,
    title: 'Mapa do Kata (Embusen)',
    description: 'O mapa do chão de cada kata com o número de cada aplicação no ponto onde ela acontece.',
    image: '/images/bonus-4-600.webp',
    srcSet: '/images/bonus-4-400.webp 400w, /images/bonus-4-600.webp 600w',
    checks: [
      'Embusen completo dos 12 katas Goju-Ryu',
      'Numeração exata de cada aplicação no trajeto',
      'Ajuda a memorizar a sequência e a direção',
    ],
    value: 'R$23',
  },
  {
    number: 5,
    title: 'Certificado de Conclusão',
    description: 'Ao concluir os 12 katas, você recebe o certificado do Bunkai Visual Goju-Ryu com o seu nome.',
    image: '/images/bonus-5-600.webp',
    srcSet: '/images/bonus-5-400.webp 400w, /images/bonus-5-600.webp 600w',
    checks: [
      'Emitido com o seu nome ao concluir os 12 katas',
      'Registro visual da sua jornada de estudo',
      'Formato digital pronto para salvar ou imprimir',
    ],
    value: 'R$19',
  },
];

export interface TestimonialItem {
  id: number;
  text: string;
  initials: string;
  name: string;
  belt: string;
}

export const DEPOIMENTOS: TestimonialItem[] = [
  {
    id: 1,
    text: 'Treino há 5 anos e sempre fiz o Gekisai sem saber para que servia aquele giro. Na primeira ficha eu entendi: é para soltar quem segura o seu pulso. Levei para o dojo e o sensei me chamou para mostrar para a turma.',
    initials: 'TR',
    name: 'T.R.',
    belt: 'faixa roxa de Goju-Ryu',
  },
  {
    id: 2,
    text: 'No exame para a faixa marrom a banca pediu o bunkai do Saifa. Duas semanas antes eu não sabia explicar nem a abertura. Estudei uma ficha por dia no celular e respondi movimento por movimento. Passei.',
    initials: 'CS',
    name: 'C.S.',
    belt: 'faixa marrom de Goju-Ryu',
  },
  {
    id: 3,
    text: 'Parei de treinar aos 20 achando que kata era dança. Voltei aos 41 e o bunkai mudou tudo: cada movimento tem um atacante na frente.',
    initials: 'ML',
    name: 'M.L.',
    belt: 'voltou a treinar aos 41 anos',
  },
];

export interface AccessStep {
  number: number;
  icon: 'shield' | 'mail' | 'bookOpen' | 'users';
  title: string;
  description: string;
}

export const ACCESS_STEPS: AccessStep[] = [
  {
    number: 1,
    icon: 'shield',
    title: 'Conclua sua compra',
    description: 'Após a confirmação do pagamento, seu acesso é liberado.',
  },
  {
    number: 2,
    icon: 'mail',
    title: 'Receba o material',
    description: 'Acesso imediato no seu e-mail, para celular, tablet ou computador.',
  },
  {
    number: 3,
    icon: 'bookOpen',
    title: 'Escolha o kata',
    description: 'Fichas de bunkai lado a lado, organizadas por nível.',
  },
  {
    number: 4,
    icon: 'users',
    title: 'Leve para o dojo',
    description: 'Consulte pelo celular, imprima em A4 e treine em dupla.',
  },
];

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: 'Meu sensei ensina um bunkai diferente. O material ainda serve?',
    answer:
      'Serve. Cada movimento pode ter mais de uma aplicação; a ficha mostra a mais usada nos exames, com o ataque e a resposta, e você compara com a versão do seu sensei.',
  },
  {
    id: 2,
    question: 'Quais katas estão no material?',
    answer:
      'Os 12 katas do Goju-Ryu: Sanchin, Tensho, Gekisai Dai Ichi, Gekisai Dai Ni, Saifa, Seiunchin, Shisochin, Sanseru, Sepai, Kururunfa, Seisan e Suparinpei.',
  },
  {
    id: 3,
    question: 'Sou faixa branca ou amarela. Serve para mim?',
    answer:
      'Sim. Comece pelo Sanchin e pelos Gekisai, que são os katas das primeiras faixas. Cada kata vem marcado com o nível em que é cobrado.',
  },
  {
    id: 4,
    question: 'A ordem dos katas na minha federação é diferente. E agora?',
    answer:
      'O material é organizado por nível, não por faixa exata, justamente porque a ordem varia entre federações. Você estuda o kata que a sua banca vai cobrar, na ordem da sua escola.',
  },
  {
    id: 5,
    question: 'Kata funciona de verdade na defesa pessoal?',
    answer:
      'Funciona quando você treina a aplicação, e não só a forma. O bônus Defesa Pessoal mostra 12 situações reais e o trecho do kata que responde a cada uma.',
  },
  {
    id: 6,
    question: 'O material é físico ou digital?',
    answer:
      'Totalmente digital. Você consulta pelo celular, tablet ou computador e pode imprimir as fichas em A4 para levar ao dojo.',
  },
  {
    id: 7,
    question: 'Como vou ter acesso ao material?',
    answer:
      'Após a confirmação do pagamento, você recebe as instruções de acesso no e-mail. Acesso imediato e vitalício, sem mensalidades.',
  },
  {
    id: 8,
    question: 'O produto tem garantia?',
    answer: 'Sim, 7 dias de garantia com reembolso integral.',
  },
  {
    id: 9,
    question: 'O material substitui as aulas com o sensei?',
    answer:
      'Não. Ele complementa os treinos: você estuda em casa para que serve cada movimento e treina a aplicação no dojo.',
  },
];

export const PLANO_BASICO_ITEMS: string[] = [
  '120 aplicações de bunkai desenhadas',
  'Os 12 katas Goju-Ryu',
  'Versão celular e A4',
];

export const PLANO_COMPLETO_ITEMS: string[] = [
  '120 aplicações de bunkai desenhadas',
  'Os 12 katas Goju-Ryu',
  'Ataque, resposta e erro em cada ficha',
  'Organizado por nível',
  'Versão celular e A4',
  'Bônus 1: Defesa Pessoal do Goju-Ryu',
  'Bônus 2: Bunkai em Dupla: 12 Roteiros',
  'Bônus 3: Simulado da Banca de Bunkai',
  'Bônus 4: Mapa do Kata (Embusen)',
  'Bônus 5: Certificado de Conclusão',
];

export type LegalDocType = 'privacidade' | 'termos' | 'contato';

export const LEGAL_DOCS: Record<LegalDocType, { title: string; paragraphs: string[] }> = {
  privacidade: {
    title: 'Política de Privacidade',
    paragraphs: [
      'Respeitamos a privacidade dos visitantes do Bunkai Visual Goju-Ryu. Esta página é informativa e direciona o usuário para o ambiente seguro de checkout para conclusão do pedido.',
      'Os parâmetros de origem da visita (como UTMs) podem ser repassados ao checkout apenas para identificação da campanha. Os dados de pagamento são processados diretamente pela plataforma de checkout com criptografia.',
      'Não vendemos, alugamos ou compartilhamos informações pessoais com terceiros para fins não autorizados. Para solicitações relacionadas aos seus dados, utilize os canais de atendimento informados no e-mail de confirmação da compra.',
    ],
  },
  termos: {
    title: 'Termos de Uso',
    paragraphs: [
      'O Bunkai Visual Goju-Ryu é um material digital de apoio educacional para praticantes de karatê Goju-Ryu, destinado ao estudo individual e complementar às aulas presenciais.',
      'O acesso é liberado após a confirmação do pagamento, em caráter pessoal e intransferível, nas versões digital para celular e A4 para impressão própria.',
      'O material não substitui a orientação de um sensei qualificado nem garante aprovação em exames de faixa. Treine sempre com supervisão adequada e respeitando seus limites físicos. Você conta com 7 dias de garantia para solicitar reembolso integral.',
    ],
  },
  contato: {
    title: 'Contato',
    paragraphs: [
      'Dúvidas sobre acesso ao material, download das fichas em versão celular ou A4, ou sobre o certificado de conclusão são atendidas pelos canais informados no e-mail de confirmação do seu pedido.',
      'Caso ainda não tenha recebido o e-mail após a confirmação do pagamento, verifique também as pastas de Spam, Promoções ou Lixo Eletrônico.',
      'Solicitações de reembolso dentro do prazo de 7 dias podem ser feitas diretamente pelo suporte da plataforma de pagamento utilizando o e-mail cadastrado na compra.',
    ],
  },
};

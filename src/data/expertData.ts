export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  iconName: 'user-check' | 'shield-check' | 'compass' | 'smile' | 'clock';
}

export interface ConsultationStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const EXPERT_INFO = {
  name: 'Leticia Silva',
  role: 'Implantodontista',
  cro: 'CRO MG 46941',
  city: 'Uberlândia/MG',
  address: 'Rua Ana Carneiro, 192, Uberlândia/MG',
  whatsappBaseUrl: 'https://wa.me/553492557285',
  whatsappUrl:
    'https://wa.me/553492557285?text=Ol%C3%A1%20Dra.%20Leticia%2C%20gostaria%20de%20agendar%20minha%20primeira%20consulta%20gratuita.',
  instagramUrl: 'https://www.instagram.com/draleticia.silva/',
  instagramHandle: '@draleticia.silva',
  heroPhoto: {
    src: 'https://i.imgur.com/tye2GVK.png',
    alt: 'Dra. Leticia Silva, implantodontista em Uberlândia/MG',
  },
  aboutPhoto: {
    src: 'https://i.imgur.com/nfk1r3K.png',
    alt: 'Dra. Leticia Silva em atendimento odontológico personalizado',
  },
};

export const ABOUT_BULLETS: string[] = [
  'Atendimento direto comigo em todas as etapas, da primeira conversa ao acompanhamento pós-tratamento.',
  'Planejamento individualizado para devolver firmeza na mastigação e naturalidade no sorriso.',
  'Explicações claras, sem termos complicados e sem pressa para tirar todas as suas dúvidas.',
  'Cuidado focado em conforto, acolhimento e segurança para quem tem receio de dentista.',
];

/**
 * Galeria de resultados reais (antes/depois e casos clínicos).
 * Para adicionar novas imagens no futuro, basta incluir um novo objeto neste array com o link em `src`.
 */
export const RESULTS_GALLERY: GalleryPhoto[] = [
  {
    id: 'resultado-01',
    src: 'https://i.imgur.com/bZcZT5V.png',
    alt: 'Resultado de reabilitação oral com implantes realizada por Dra. Leticia Silva',
    caption: 'Reabilitação planejada para recuperar função e naturalidade',
  },
  {
    id: 'resultado-02',
    src: 'https://i.imgur.com/hJVmylM.png',
    alt: 'Antes e depois de tratamento com implantes dentários',
    caption: 'Equilíbrio estético e segurança ao sorrir novamente',
  },
  {
    id: 'resultado-03',
    src: 'https://i.imgur.com/ZI4neG2.png',
    alt: 'Resultado clínico de implante dentário e harmonia do sorriso',
    caption: 'Alinhamento natural e conforto ao mastigar',
  },
  {
    id: 'resultado-04',
    src: 'https://i.imgur.com/JqkhTbM.png',
    alt: 'Transformação de sorriso com planejamento em implantodontia',
    caption: 'Acabamento discreto pensado para combinar com o rosto',
  },
  {
    id: 'resultado-05',
    src: 'https://i.imgur.com/xezfV6A.png',
    alt: 'Caso finalizado de prótese sobre implante',
    caption: 'Estabilidade e confiança no dia a dia',
  },
  {
    id: 'resultado-06',
    src: 'https://i.imgur.com/AccO1Xc.png',
    alt: 'Resultado de acompanhamento em implantodontia por Leticia Silva',
    caption: 'Sorriso restaurado com acompanhamento próximo',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'direto-comigo',
    title: 'Você fala diretamente comigo',
    description:
      'Sem passar de profissional em profissional. Eu acompanho o seu caso desde a avaliação inicial até a finalização.',
    iconName: 'user-check',
  },
  {
    id: 'planejamento-seguro',
    title: 'Planejamento feito com calma',
    description:
      'Cada sorriso e cada estrutura óssea têm suas particularidades. Avalio tudo com atenção antes de indicar qualquer caminho.',
    iconName: 'compass',
  },
  {
    id: 'sem-dor-acolhimento',
    title: 'Conforto em primeiro lugar',
    description:
      'Sei que o medo trava muita gente. Por isso preparo cada etapa respeitando o seu ritmo e esclarecendo cada passo.',
    iconName: 'shield-check',
  },
  {
    id: 'resultado-natural',
    title: 'Estética natural ao sorrir e comer',
    description:
      'O objetivo é que você se esqueça de que usa implante — mastigando com firmeza e sorrindo sem constrangimento.',
    iconName: 'smile',
  },
  {
    id: 'transparencia-total',
    title: 'Transparência desde o primeiro dia',
    description:
      'Na sua primeira consulta gratuita, você entende o diagnóstico e todas as possibilidades sem pressão para fechar nada na hora.',
    iconName: 'clock',
  },
];

export const CONSULTATION_STEPS: ConsultationStep[] = [
  {
    stepNumber: '01',
    title: 'Contato pelo WhatsApp',
    description:
      'Você clica no botão do WhatsApp, conta rapidamente o que precisa e escolhe os melhores dias e horários para você.',
  },
  {
    stepNumber: '02',
    title: 'Agendamento sem burocracia',
    description:
      'Confirmamos a sua ida ao consultório na Rua Ana Carneiro, 192, em Uberlândia/MG, de forma simples e ágil.',
  },
  {
    stepNumber: '03',
    title: 'Avaliação gratuita e sem compromisso',
    description:
      'Conversamos pessoalmente, eu avalio o seu caso com atenção e explico com clareza o plano ideal para o seu sorriso.',
  },
];

export const BEHIND_THE_SCENES: GalleryPhoto[] = [
  {
    id: 'bastidores-01',
    src: 'https://i.imgur.com/Lpzoa5F.png',
    alt: 'Dra. Leticia Silva no consultório em Uberlândia/MG',
    caption: 'Acompanhamento próximo em todas as fases do seu tratamento na Rua Ana Carneiro, 192.',
  },
];

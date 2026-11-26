/**
 * Conteúdo central do site. Nada aqui pode ser inventado (AGENTS.md, seção 6).
 * Campos `null` = dado pendente (TODO). O template esconde o que for `null`
 * e o JSON-LD omite o campo.
 */

export type CityId = 'salvador' | 'brasilia';

export interface ClinicInfo {
  name: string;
  epao: string;
  technicalLead: string;
}

export interface CityLocation {
  id: CityId;
  city: string;
  state: 'BA' | 'DF';
  label: string;
  /** Endereço completo, exatamente como no Google Business Profile (NAP). */
  streetAddress: string | null; // TODO
  district: string | null; // TODO
  postalCode: string | null; // TODO
  /** Dias e horários de atendimento nesta cidade. */
  schedule: string | null; // TODO
  /** WhatsApp só com dígitos, formato internacional: 55 + DDD + número. */
  whatsapp: string | null; // TODO
  phoneDisplay: string | null; // TODO
  /** Link "Como chegar" (Google Maps). */
  directionsUrl: string | null; // TODO
  /** URL do iframe do Google Maps (embed). */
  mapEmbedUrl: string | null; // TODO
  geo: { latitude: number; longitude: number } | null; // TODO
  /** Registro exigido para atuar nesta cidade. */
  registration: string | null;
  clinic: ClinicInfo | null; // TODO, se houver pessoa jurídica
}

export interface Procedure {
  slug: string;
  /** Nome genérico (nunca marca comercial). */
  name: string;
  area: 'estetica-facial' | 'odontologia';
  summary: string;
  /** Só aparece no site quando a Drª. confirmar que realiza. */
  confirmed: boolean;
}

export interface FacialPillar {
  title: string;
  text: string;
  /** Nome-base da imagem (scripts/optimize-images.mjs). */
  image: string;
  alt: string;
  /** Ponto de interesse da foto no recorte (object-position). */
  focus: string;
  /** Foto horizontal: precisa de um arquivo maior para preencher o recorte vertical. */
  landscape: boolean;
  /** Ocupa a coluna larga no desktop. */
  wide: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  enabled: boolean;
}

export interface Testimonial {
  /** Texto real, fiel ao original (só grafia corrigida). */
  text: string;
  /** Primeiro nome + inicial. */
  author: string;
  source: string;
  enabled: boolean;
}

export const professional = {
  name: 'Drª. Victoria Da Rocha',
  shortName: 'Drª. Victoria',
  givenName: 'Victoria',
  familyName: 'Da Rocha',
  title: 'Cirurgiã-Dentista',
  croBA: 'CRO-BA 31264',
  /** Inscrição secundária no CRO-DF. BLOQUEIO para publicar a parte de Brasília. */
  croDF: null as string | null, // TODO
  /** Só preencher com registro de especialista no CRO. */
  specialty: null as string | null, // TODO
  /** Texto usado enquanto não houver registro de especialidade. */
  practiceArea: 'Atuação em Harmonização Facial',
  /** Graduação e pós-graduações. */
  education: [] as string[], // TODO
  instagramHandle: null as string | null, // TODO, sem @
} as const;

export const brand = {
  displayName: 'Drª. Victoria Da Rocha — Odontologia & Estética Facial',
  areas: 'Odontologia & Estética Facial',
  sloganLine1: 'Menos exagero.',
  sloganLine2: 'Mais autenticidade.',
} as const;

export const site = {
  /** URL de produção, sem barra no final. */
  url: null as string | null, // TODO domínio
  title: 'Harmonização Facial em Salvador e Brasília | Drª. Victoria Da Rocha',
  description:
    'Harmonização facial natural e odontologia em Salvador e Brasília com a Drª. Victoria Da Rocha (CRO-BA 31264). Menos exagero, mais autenticidade.',
  ogImage: '/og-image.jpg',
  ogImageAlt: 'Retrato da Drª. Victoria Da Rocha, cirurgiã-dentista',
  themeColor: '#f6f1ea',
  /** Endpoint do formulário de contato. */
  contactEndpoint: null as string | null, // TODO
} as const;

export const locations: readonly CityLocation[] = [
  {
    id: 'salvador',
    city: 'Salvador',
    state: 'BA',
    label: 'Salvador – BA',
    streetAddress: null,
    district: null,
    postalCode: null,
    schedule: null,
    whatsapp: null,
    phoneDisplay: null,
    directionsUrl: null,
    mapEmbedUrl: null,
    geo: null,
    registration: professional.croBA,
    clinic: null,
  },
  {
    id: 'brasilia',
    city: 'Brasília',
    state: 'DF',
    label: 'Brasília – DF',
    streetAddress: null,
    district: null,
    postalCode: null,
    schedule: null,
    whatsapp: null,
    phoneDisplay: null,
    directionsUrl: null,
    mapEmbedUrl: null,
    geo: null,
    registration: professional.croDF,
    clinic: null,
  },
];

/**
 * Pilares da harmonização na visão da Drª. (conceitual, sem citar procedimentos).
 * As fotos são conceituais: o `alt` não identifica a pessoa nem sugere resultado.
 */
export const facialPillars: readonly FacialPillar[] = [
  {
    title: 'Avaliação global do rosto',
    text: 'O rosto é observado como um todo: proporções, expressão, movimento e a forma como cada traço conversa com os outros.',
    image: 'facial-portrait',
    alt: 'Retrato de uma mulher de cabelos castanhos ondulados, com expressão serena',
    focus: '50% 12%',
    landscape: false,
    wide: false,
  },
  {
    title: 'Planejamento individual',
    text: 'Cada plano nasce da escuta e da anatomia de quem está na cadeira. Não existe protocolo pronto nem rosto de referência.',
    image: 'facial-assessment',
    alt: 'Profissional de jaleco e luvas observa com atenção o rosto de uma paciente em um consultório',
    focus: '78% 50%',
    landscape: true,
    wide: true,
  },
  {
    title: 'Naturalidade como critério',
    text: 'A pergunta que guia cada decisão é simples: isso respeita quem você é? Quando a resposta é não, a indicação também é não.',
    image: 'facial-smile',
    alt: 'Mulher sorrindo com naturalidade, com a mão apoiada no queixo, em fundo neutro',
    focus: '24% 50%',
    landscape: true,
    wide: false,
  },
];

/**
 * Procedimentos — TODO: aguardando confirmação da Drª. Só os `confirmed: true` aparecem.
 * Nomes genéricos e texto informativo, sem promessas.
 */
export const procedures: readonly Procedure[] = [
  {
    slug: 'toxina-botulinica',
    name: 'Toxina botulínica',
    area: 'estetica-facial',
    summary: 'Atua sobre a contração de músculos da expressão. A dose e os pontos são definidos na avaliação, preservando o movimento natural do rosto.',
    confirmed: false,
  },
  {
    slug: 'preenchimento-acido-hialuronico',
    name: 'Preenchimento com ácido hialurônico',
    area: 'estetica-facial',
    summary: 'Repõe volume e contorno em áreas como lábios, mento e mandíbula, respeitando as proporções de cada rosto.',
    confirmed: false,
  },
  {
    slug: 'bioestimulador-de-colageno',
    name: 'Bioestimulador de colágeno',
    area: 'estetica-facial',
    summary: 'Estimula a produção de colágeno pelo próprio organismo, de forma gradual. A resposta varia de pessoa para pessoa.',
    confirmed: false,
  },
  {
    slug: 'rinomodelacao',
    name: 'Rinomodelação',
    area: 'estetica-facial',
    summary: 'Ajustes sutis no contorno do nariz com ácido hialurônico, sem cirurgia, quando a avaliação indicar.',
    confirmed: false,
  },
  {
    slug: 'fios-de-pdo',
    name: 'Fios de PDO',
    area: 'estetica-facial',
    summary: 'Fios absorvíveis que dão suporte aos tecidos e estimulam colágeno. Indicação definida após avaliação.',
    confirmed: false,
  },
  {
    slug: 'skinbooster',
    name: 'Skinbooster',
    area: 'estetica-facial',
    summary: 'Hidratação profunda da pele com ácido hialurônico, voltada à qualidade e ao viço da pele.',
    confirmed: false,
  },
  {
    slug: 'clinica-geral',
    name: 'Clínica geral',
    area: 'odontologia',
    summary: 'Prevenção, diagnóstico e tratamentos de rotina, base para qualquer planejamento estético.',
    confirmed: false,
  },
  {
    slug: 'clareamento',
    name: 'Clareamento dental',
    area: 'odontologia',
    summary: 'Clareamento supervisionado, com tom definido em conjunto e compatível com o rosto e o sorriso.',
    confirmed: false,
  },
  {
    slug: 'facetas',
    name: 'Lentes de contato e facetas',
    area: 'odontologia',
    summary: 'Planejadas a partir da proporção do rosto e do sorriso, evitando dentes padronizados.',
    confirmed: false,
  },
  {
    slug: 'resinas',
    name: 'Resinas estéticas',
    area: 'odontologia',
    summary: 'Correções de forma e cor com preservação da estrutura natural do dente.',
    confirmed: false,
  },
  {
    slug: 'gengivoplastia',
    name: 'Gengivoplastia',
    area: 'odontologia',
    summary: 'Ajuste do contorno gengival para equilibrar a proporção entre gengiva e dentes.',
    confirmed: false,
  },
  {
    slug: 'bruxismo-dtm',
    name: 'Bruxismo e DTM',
    area: 'odontologia',
    summary: 'Avaliação e tratamento do apertamento dental e das disfunções da articulação temporomandibular.',
    confirmed: false,
  },
];

/** Princípios da odontologia (conceituais, sempre visíveis). */
export const dentistryPrinciples = [
  {
    title: 'Uma só análise',
    text: 'A forma dos dentes, a linha do sorriso e as proporções do rosto são analisadas em conjunto, para que um não destoe do outro.',
  },
  {
    title: 'Saúde antes da estética',
    text: 'Gengiva, mordida e estrutura dental vêm primeiro. A estética só faz sentido sobre uma base saudável.',
  },
  {
    title: 'Preservar o que é seu',
    text: 'Sempre que possível, o caminho escolhido é o mais conservador, mantendo a estrutura natural dos dentes.',
  },
] as const;

export const journeySteps = [
  {
    title: 'Avaliação e escuta',
    text: 'A primeira conversa é sobre você: o que incomoda, o que você gosta no seu rosto e no seu sorriso, seu histórico de saúde e suas expectativas.',
  },
  {
    title: 'Análise facial e planejamento individual',
    text: 'Com base na anatomia e na expressão, a Drª. Victoria explica o que é indicado, o que não é, e por quê. Às vezes, a melhor indicação é não fazer nada.',
  },
  {
    title: 'Procedimento com segurança',
    text: 'Cada etapa é realizada com técnica, materiais regularizados e biossegurança, sempre dentro da competência do cirurgião-dentista.',
  },
  {
    title: 'Acompanhamento e retorno',
    text: 'O cuidado continua depois do procedimento. Os retornos permitem acompanhar a resposta do seu organismo e ajustar o plano com calma.',
  },
] as const;

export const faq: readonly FaqItem[] = [
  {
    question: 'O resultado fica natural?',
    answer:
      'Naturalidade é o critério principal do planejamento. A proposta é equilibrar e realçar traços que já são seus, respeitando a anatomia e a expressão, e não reproduzir um padrão. Cada organismo responde de um jeito, por isso os resultados variam de pessoa para pessoa.',
    enabled: true,
  },
  {
    question: 'Dentista pode fazer harmonização facial?',
    answer:
      'Sim. A Harmonização Orofacial é uma especialidade da odontologia reconhecida pelo Conselho Federal de Odontologia (CFO), e o cirurgião-dentista pode realizar os procedimentos dentro da competência definida pelo conselho.',
    enabled: true,
  },
  {
    question: 'Harmonização facial dói?',
    answer:
      'A sensação varia de pessoa para pessoa e de procedimento para procedimento. Na avaliação, a Drª. Victoria explica como cada etapa acontece e quais cuidados podem ser usados para deixar você mais confortável.',
    enabled: true,
  },
  {
    // TODO: habilitar só se a toxina botulínica for confirmada como procedimento realizado.
    question: 'Quanto tempo dura a toxina botulínica?',
    answer:
      'A duração varia de pessoa para pessoa e depende de fatores como metabolismo, área tratada e dose. A Drª. Victoria orienta sobre o acompanhamento adequado para o seu caso durante a avaliação.',
    enabled: false,
  },
  {
    question: 'Como é a primeira avaliação?',
    answer:
      'É uma conversa sem pressa: escuta das suas expectativas, histórico de saúde, análise do rosto e do sorriso e explicação das possibilidades, incluindo quando um procedimento não é indicado. Nenhum procedimento é decidido sem que você entenda o plano.',
    enabled: true,
  },
  {
    question: 'Atende em Salvador e em Brasília?',
    answer:
      'Sim, a Drª. Victoria atende nas duas cidades. Escolha a cidade na seção de atendimento ou no contato para ver as informações e agendar sua avaliação.',
    enabled: true,
  },
  {
    question: 'Preciso fazer vários procedimentos de uma vez?',
    answer:
      'Não. O plano é individual e pode ser feito em etapas, no seu tempo. Muitas vezes, poucos ajustes bem indicados são suficientes para manter a naturalidade.',
    enabled: true,
  },
];

/** Depoimentos reais — TODO: aguardando textos fornecidos pela Drª. */
export const testimonials: readonly Testimonial[] = [];

export const navLinks = [
  { label: 'Filosofia', href: '#filosofia' },
  { label: 'Estética Facial', href: '#estetica-facial' },
  { label: 'Odontologia', href: '#odontologia' },
  { label: 'A Drª.', href: '#sobre' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
] as const;

export function whatsappLink(location: CityLocation): string | null {
  const message = `Olá, Drª. Victoria! Gostaria de agendar uma avaliação em ${location.city}.`;
  // Sem número cadastrado (TODO), abre o WhatsApp para a pessoa escolher o contato.
  return `https://wa.me/${location.whatsapp ?? ''}?text=${encodeURIComponent(message)}`;
}

export function instagramUrl(): string | null {
  return professional.instagramHandle ? `https://www.instagram.com/${professional.instagramHandle}/` : null;
}

export function formatAddress(location: CityLocation): string | null {
  if (!location.streetAddress) return null;
  return [location.streetAddress, location.district, `${location.city} – ${location.state}`, location.postalCode]
    .filter(Boolean)
    .join(', ');
}

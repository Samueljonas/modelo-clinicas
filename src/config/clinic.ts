export type IconName =
  // Tratamentos (Odontologia & Estética)
  | "Sparkles"
  | "Smile"
  | "ScanLine"
  | "Syringe"
  | "HeartPulse"
  | "Stethoscope"
  | "Gem"
  | "Sun"
  | "Wand2"
  // Confiança, Qualidade & Diferenciais
  | "ShieldCheck"
  | "Award"
  | "BadgeCheck"
  | "CheckCircle2"
  | "HeartHandshake"
  | "Star"
  | "ThumbsUp"
  | "Microscope"
  | "Cpu"
  // Atendimento, Agenda & Localização
  | "Clock"
  | "Calendar"
  | "CalendarCheck"
  | "MapPin"
  | "Navigation"
  | "Phone"
  | "Mail"
  | "MessageCircle"
  | "Car"
  | "Accessibility"
  // Equipe & Estrutura
  | "Users"
  | "UserCheck"
  | "GraduationCap"
  | "Building2";

export type SocialPlatform = "instagram" | "facebook" | "youtube";

export interface ImageAsset {
  src: string;
  alt: string;
  fallbackVariant?: "clinic" | "doctor";
  fallbackInitials?: string;
}

export interface WhatsAppCta {
  label: string;
  whatsappMessage?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SectionBase {
  id: string;
  enabled?: boolean;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export interface ClinicTheme {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  accent: string;
  accentHover: string;
  star: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
}

export interface ClinicBrand {
  name: string;
  shortName: string;
  tagline: string;
  registrationNotice: string;
  logo: {
    src?: string;
    alt: string;
    icon: IconName;
  };
}

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
  handle: string;
}

export interface ClinicContact {
  /** Apenas dígitos com DDI + DDD (ex.: "5582999999999") */
  whatsappNumber: string;
  phoneDisplay: string;
  email?: string;
  defaultWhatsappMessage: string;
  floatingButton: {
    enabled: boolean;
    label: string;
    ariaLabel: string;
    whatsappMessage?: string;
  };
  socials: SocialLink[];
}

export interface ClinicNavigation {
  links: NavLink[];
  cta: WhatsAppCta;
  mobileMenuAriaLabel: string;
}

export interface ClinicSEO {
  title: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: string;
  city: string;
  state: string;
  openGraph: {
    title: string;
    description: string;
    image: string;
  };
  structuredData: {
    schemaType: "Dentist" | "MedicalClinic" | "HealthAndBeautyBusiness";
    priceRange?: string;
  };
}

export interface HeroSection {
  id: string;
  badge: {
    icon: IconName;
    text: string;
  };
  headline: string;
  headlineHighlight?: string;
  subheadline: string;
  primaryCta: WhatsAppCta;
  secondaryCta: {
    label: string;
    href: string;
  };
  socialProof: {
    rating: string;
    text: string;
  };
  image: ImageAsset & {
    floatingCard: {
      title: string;
      subtitle: string;
      icon: IconName;
    };
  };
}

export interface TreatmentItem {
  id: string;
  title: string;
  shortDescription: string;
  icon: IconName;
  tag?: string;
  ctaLabel?: string;
  whatsappMessage?: string;
}

export interface TreatmentsSection extends SectionBase {
  defaultCtaLabel: string;
  whatsappMessageTemplate: string;
  items: TreatmentItem[];
}

export interface DifferentialItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface AboutSection extends SectionBase {
  description: string;
  image: ImageAsset;
  metrics: Array<{ value: string; label: string }>;
  differentials: DifferentialItem[];
}

export interface TeamMember {
  name: string;
  role: string;
  registration: string;
  bio: string;
  photo: ImageAsset;
}

export interface TeamSection extends SectionBase {
  members: TeamMember[];
}

export interface ReviewItem {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  text: string;
  treatment?: string;
  avatarInitials: string;
}

export interface ReviewsSection extends SectionBase {
  googleSummary: {
    rating: string;
    totalReviewsLabel: string;
    badgeText: string;
    sourceLabel: string;
  };
  items: ReviewItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSection extends SectionBase {
  items: FaqItem[];
  bottomCta: {
    text: string;
    cta: WhatsAppCta;
  };
}

export interface BusinessHour {
  days: string;
  time: string;
}

export interface LocationSection extends SectionBase {
  addressLabel: string;
  hoursLabel: string;
  contactLabel: string;
  socialLabel: string;
  address: {
    street: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    reference?: string;
    fullDisplay: string;
  };
  hours: BusinessHour[];
  parkingInfo?: string;
  map: {
    title: string;
    embedUrl: string;
    directionsUrl: string;
    directionsLabel: string;
  };
  whatsappCta: WhatsAppCta;
}

export interface FooterConfig {
  description: string;
  quickLinksTitle: string;
  contactTitle: string;
  hoursTitle: string;
  copyrightYear: number;
  copyrightSuffix: string;
  credits: {
    enabled: boolean;
    prefix: string;
    authorName: string;
    authorUrl?: string;
  };
}

export interface ClinicConfig {
  brand: ClinicBrand;
  theme: ClinicTheme;
  contact: ClinicContact;
  navigation: ClinicNavigation;
  seo: ClinicSEO;
  hero: HeroSection;
  treatments: TreatmentsSection;
  about: AboutSection;
  team: TeamSection;
  reviews: ReviewsSection;
  faq: FaqSection;
  location: LocationSection;
  footer: FooterConfig;
}

// ============================================================================
// HELPERS DE WHATSAPP
// ============================================================================
export function sanitizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function buildWhatsAppUrl(phone: string, message?: string): string {
  const cleanPhone = sanitizePhone(phone);
  const baseUrl = `https://wa.me/${cleanPhone}`;
  const trimmed = message?.trim();
  if (!trimmed) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(trimmed)}`;
}

export function buildTreatmentWhatsAppUrl(
  config: Pick<ClinicConfig, "brand" | "contact" | "treatments">,
  treatment: Pick<TreatmentItem, "title" | "whatsappMessage">
): string {
  const message =
    treatment.whatsappMessage ??
    config.treatments.whatsappMessageTemplate
      .replace("{treatment}", treatment.title)
      .replace("{clinic}", config.brand.name);

  return buildWhatsAppUrl(
    config.contact.whatsappNumber,
    message || config.contact.defaultWhatsappMessage
  );
}

// ============================================================================
// CONFIGURAÇÃO DA CLÍNICA (EDITE APENAS ESTE OBJETO PARA UM NOVO CLIENTE)
// ============================================================================
export const clinicConfig: ClinicConfig = {
  brand: {
    name: "Clínica Sorriso & Saúde",
    shortName: "Sorriso & Saúde",
    tagline: "Odontologia e Estética Facial em Palmeira dos Índios, AL",
    registrationNotice: "CRO-AL EPAO 1482 • RT Dra. Camila Cavalcante (CRO-AL 4821)",
    logo: {
      alt: "Logotipo Clínica Sorriso & Saúde",
      icon: "Sparkles",
    },
  },

  theme: {
    primary: "#0F766E",
    primaryHover: "#115E59",
    primarySoft: "#F0FDFA",
    accent: "#16A34A",
    accentHover: "#15803D",
    star: "#D97706",
    bg: "#FAFAFA",
    surface: "#FFFFFF",
    text: "#0F172A",
    muted: "#475569",
    border: "#E2E8F0",
  },

  contact: {
    whatsappNumber: "5582999990000",
    phoneDisplay: "(82) 99999-0000",
    email: "contato@sorrisoesaude.com.br",
    defaultWhatsappMessage:
      "Olá! Vim pelo site da Clínica Sorriso & Saúde e gostaria de agendar uma avaliação.",
    floatingButton: {
      enabled: true,
      label: "WhatsApp",
      ariaLabel: "Agendar avaliação pelo WhatsApp",
      whatsappMessage:
        "Olá! Gostaria de agendar uma avaliação na Clínica Sorriso & Saúde.",
    },
    socials: [
      {
        platform: "instagram",
        label: "Instagram",
        handle: "@clinicasorrisoesaude.pi",
        url: "https://instagram.com/clinicasorrisoesaude.pi",
      },
    ],
  },

  navigation: {
    links: [
      { label: "Início", href: "#inicio" },
      { label: "Tratamentos", href: "#tratamentos" },
      { label: "Sobre", href: "#sobre" },
      { label: "Equipe", href: "#equipe" },
      { label: "Avaliações", href: "#avaliacoes" },
      { label: "Localização", href: "#localizacao" },
    ],
    cta: {
      label: "Agendar pelo WhatsApp",
      whatsappMessage:
        "Olá! Gostaria de agendar uma avaliação na Clínica Sorriso & Saúde.",
    },
    mobileMenuAriaLabel: "Abrir menu de navegação",
  },

  seo: {
    title:
      "Clínica Sorriso & Saúde | Dentista e Estética Facial em Palmeira dos Índios, AL",
    description:
      "Odontologia humanizada e harmonização facial em Palmeira dos Índios. Implantes, clareamento, alinhadores e prevenção com hora marcada. Agende sua avaliação pelo WhatsApp.",
    keywords: [
      "dentista em Palmeira dos Índios",
      "clínica odontológica Palmeira dos Índios",
      "clínica de estética em Palmeira dos Índios",
      "harmonização facial Palmeira dos Índios",
      "implante dentário Palmeira dos Índios",
      "clareamento dental AL",
      "alinhadores invisíveis Palmeira dos Índios",
      "ortodontia Palmeira dos Índios",
    ],
    siteUrl: "https://clinicasorrisoesaude.vercel.app",
    locale: "pt_BR",
    city: "Palmeira dos Índios",
    state: "AL",
    openGraph: {
      title:
        "Clínica Sorriso & Saúde — Odontologia e Estética Facial em Palmeira dos Índios",
      description:
        "Cuidado odontológico sem pressa e estética facial natural no centro de Palmeira dos Índios. Avaliação transparente e agendamento rápido pelo WhatsApp.",
      image:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    },
    structuredData: {
      schemaType: "Dentist",
      priceRange: "$$",
    },
  },

  hero: {
    id: "inicio",
    badge: {
      icon: "MapPin",
      text: "Atendimento em Palmeira dos Índios e região • AL",
    },
    headline: "Cuidado odontológico e estético humanizado para o seu",
    headlineHighlight: "sorriso",
    subheadline:
      "Odontologia moderna e estética facial natural no centro de Palmeira dos Índios — com diagnóstico claro, ambiente acolhedor e agendamento rápido pelo WhatsApp.",
    primaryCta: {
      label: "Agendar avaliação no WhatsApp",
      whatsappMessage:
        "Olá! Vi o site da Clínica Sorriso & Saúde e gostaria de agendar minha avaliação.",
    },
    secondaryCta: {
      label: "Conhecer tratamentos",
      href: "#tratamentos",
    },
    socialProof: {
      rating: "4.9",
      text: "no Google · Mais de 140 avaliações em Palmeira dos Índios",
    },
    image: {
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
      alt: "Consultório moderno e acolhedor da Clínica Sorriso & Saúde em Palmeira dos Índios",
      fallbackVariant: "clinic",
      floatingCard: {
        icon: "ShieldCheck",
        title: "Atendimento com hora marcada",
        subtitle: "Avaliação detalhada e sem pressa",
      },
    },
  },

  treatments: {
    id: "tratamentos",
    enabled: true,
    eyebrow: "Especialidades",
    title: "Tratamentos pensados para saúde, conforto e estética natural",
    subtitle:
      "Da prevenção de rotina à reabilitação oral e harmonização facial, cada plano é explicado com clareza antes de começar.",
    defaultCtaLabel: "Tirar dúvidas no WhatsApp",
    whatsappMessageTemplate:
      "Olá! Gostaria de tirar dúvidas e agendar uma avaliação para {treatment} na {clinic}.",
    items: [
      {
        id: "implantes",
        title: "Implantes Dentários",
        shortDescription:
          "Recupere a firmeza para mastigar e a segurança para sorrir com implantes planejados digitalmente e foco total no seu conforto.",
        icon: "ShieldCheck",
        tag: "Mais procurado",
        whatsappMessage:
          "Olá! Gostaria de agendar uma avaliação para Implantes Dentários na Clínica Sorriso & Saúde.",
      },
      {
        id: "clareamento",
        title: "Clareamento Dental",
        shortDescription:
          "Dentes mais claros de forma segura e supervisionada, respeitando a sensibilidade do seu sorriso com resultado natural.",
        icon: "Sun",
        whatsappMessage:
          "Olá! Tenho interesse em fazer Clareamento Dental e gostaria de saber como funciona a avaliação.",
      },
      {
        id: "ortodontia",
        title: "Alinhadores & Ortodontia",
        shortDescription:
          "Alinhe seus dentes com discrição e previsibilidade, usando alinhadores transparentes ou aparelhos modernos acompanhados de perto.",
        icon: "ScanLine",
        whatsappMessage:
          "Olá! Quero saber mais sobre Alinhadores Transparentes e Ortodontia para agendar uma consulta.",
      },
      {
        id: "harmonizacao",
        title: "Harmonização Facial",
        shortDescription:
          "Realce sua beleza sem exageros. Procedimentos sutis para suavizar linhas de expressão e equilibrar o contorno facial com segurança.",
        icon: "Sparkles",
        whatsappMessage:
          "Olá! Gostaria de agendar uma avaliação de Harmonização Facial na Clínica Sorriso & Saúde.",
      },
      {
        id: "prevencao",
        title: "Limpeza & Prevenção",
        shortDescription:
          "Check-up completo e profilaxia delicada para manter gengivas saudáveis, evitar dores futuras e preservar seu sorriso o ano inteiro.",
        icon: "HeartPulse",
        whatsappMessage:
          "Olá! Quero agendar uma Limpeza e avaliação preventiva na Clínica Sorriso & Saúde.",
      },
      {
        id: "proteses-lentes",
        title: "Próteses & Lentes em Porcelana",
        shortDescription:
          "Restaure forma, cor e harmonia com próteses bem adaptadas e lentes em porcelana desenhadas especialmente para o seu rosto.",
        icon: "Gem",
        whatsappMessage:
          "Olá! Gostaria de informações e avaliação para Próteses ou Lentes em Porcelana.",
      },
    ],
  },

  about: {
    id: "sobre",
    enabled: true,
    eyebrow: "Sobre a clínica",
    title: "Odontologia de verdade começa ouvindo você",
    description:
      "Na Clínica Sorriso & Saúde, acreditamos que ir ao dentista não precisa ser sinônimo de pressa ou desconforto. No coração de Palmeira dos Índios, unimos tecnologia atualizada e uma equipe próxima para explicar cada etapa do seu tratamento com transparência.",
    image: {
      src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
      alt: "Estrutura moderna e higienizada para atendimento odontológico e estético",
      fallbackVariant: "clinic",
    },
    metrics: [
      { value: "+140", label: "Avaliações 5★ no Google" },
      { value: "100%", label: "Biossegurança rigorosa" },
      { value: "Até 10x", label: "Facilidade no pagamento" },
    ],
    differentials: [
      {
        icon: "Clock",
        title: "Atendimento sem pressa e pontual",
        description:
          "Consultas com hora marcada de verdade, reduzindo esperas e reservando tempo para ouvir suas dúvidas.",
      },
      {
        icon: "Microscope",
        title: "Equipamentos modernos",
        description:
          "Diagnóstico preciso e materiais de alta durabilidade para tratamentos mais confortáveis e previsíveis.",
      },
      {
        icon: "HeartHandshake",
        title: "Ambiente acolhedor",
        description:
          "Cuidado leve e escuta atenta, pensado especialmente para quem tem receio ou sensibilidade ao ir ao dentista.",
      },
      {
        icon: "BadgeCheck",
        title: "Orçamento claro e facilitado",
        description:
          "Você entende todas as etapas, prazos e opções de parcelamento antes de iniciar qualquer procedimento.",
      },
    ],
  },

  team: {
    id: "equipe",
    enabled: true,
    eyebrow: "Corpo Clínico",
    title: "Profissionais dedicados ao seu bem-estar",
    subtitle:
      "Uma equipe experiente, registrada no CRO-AL e em atualização constante para oferecer tratamentos seguros e naturais.",
    members: [
      {
        name: "Dra. Camila Cavalcante",
        role: "Implantodontia e Reabilitação Oral",
        registration: "CRO-AL 4821",
        bio: "Apaixonada por devolver confiança ao sorrir e mastigar, conduz cada planejamento de implantes e próteses com calma e linguagem simples.",
        photo: {
          src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
          alt: "Dra. Camila Cavalcante — Implantodontia e Reabilitação Oral",
          fallbackVariant: "doctor",
          fallbackInitials: "CC",
        },
      },
      {
        name: "Dr. Rafael Tenório",
        role: "Ortodontia e Alinhadores Transparentes",
        registration: "CRO-AL 5194",
        bio: "Focado em tratamentos previsíveis para jovens e adultos, acompanha de perto cada ajuste para entregar alinhamento funcional e conforto.",
        photo: {
          src: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
          alt: "Dr. Rafael Tenório — Ortodontia e Alinhadores Transparentes",
          fallbackVariant: "doctor",
          fallbackInitials: "RT",
        },
      },
      {
        name: "Dra. Larissa Medeiros",
        role: "Estética Dental e Harmonização Facial",
        registration: "CRO-AL 5638",
        bio: "Defensora da beleza natural, une clareamento, lentes em porcelana e procedimentos faciais sutis para resultados elegantes e seguros.",
        photo: {
          src: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=80",
          alt: "Dra. Larissa Medeiros — Estética Dental e Harmonização Facial",
          fallbackVariant: "doctor",
          fallbackInitials: "LM",
        },
      },
    ],
  },

  reviews: {
    id: "avaliacoes",
    enabled: true,
    eyebrow: "Avaliações reais",
    title: "A confiança de quem já passou pelo nosso consultório",
    subtitle:
      "Histórias de pacientes de Palmeira dos Índios e região que valorizam pontualidade, acolhimento e transparência.",
    googleSummary: {
      rating: "4.9",
      totalReviewsLabel: "Baseado em +140 avaliações",
      badgeText: "Avaliações verificadas no Google",
      sourceLabel: "Google",
    },
    items: [
      {
        author: "Fernanda Oliveira",
        rating: 5,
        date: "há 2 semanas",
        treatment: "Avaliação & Reabilitação",
        avatarInitials: "FO",
        text: "Sempre tive muito medo de dentista, mas a Dra. Camila teve uma paciência enorme comigo. Explicou cada passo da minha avaliação sem pressa e o atendimento começou exatamente no horário marcado.",
      },
      {
        author: "Marcos Vinícius Silva",
        rating: 5,
        date: "há 1 mês",
        treatment: "Limpeza & Alinhadores",
        avatarInitials: "MS",
        text: "Fui fazer uma limpeza e acabei começando meu tratamento com alinhadores com o Dr. Rafael. Clínica muito limpa, equipe educada e tudo transparente em relação a valores e prazos.",
      },
      {
        author: "Juliana Costa",
        rating: 5,
        date: "há 2 meses",
        treatment: "Clareamento & Harmonização",
        avatarInitials: "JC",
        text: "Fiz clareamento e harmonização facial com a Dra. Larissa e amei o resultado natural — ninguém disse que ficou artificial, só elogiaram que eu estava com o rosto descansado.",
      },
    ],
  },

  faq: {
    id: "duvidas",
    enabled: true,
    eyebrow: "Dúvidas frequentes",
    title: "Respostas rápidas antes da sua consulta",
    subtitle:
      "Reunimos as perguntas mais comuns de quem agenda a primeira avaliação conosco.",
    items: [
      {
        question: "Vocês aceitam planos odontológicos ou convênios?",
        answer:
          "Nosso atendimento é particular para garantir tempo adequado e materiais de alta qualidade em cada consulta. Porém, emitimos nota fiscal e toda a documentação necessária caso o seu plano ofereça reembolso, além de trabalharmos com condições acessíveis de pagamento.",
      },
      {
        question: "Como funciona a primeira avaliação?",
        answer:
          "Na primeira consulta, conversamos sobre suas queixas e objetivos, realizamos um exame clínico detalhado e apresentamos um plano de tratamento claro, com etapas, prazos e orçamento sem compromisso — tudo explicado sem termos complicados.",
      },
      {
        question: "Quais são as formas de pagamento aceitas?",
        answer:
          "Aceitamos PIX, dinheiro, cartão de débito e parcelamento no cartão de crédito em até 10x sem juros (de acordo com o plano de tratamento). Nossa equipe ajuda a escolher a opção que melhor cabe no seu bolso.",
      },
      {
        question: "Onde fica a clínica e tem local fácil para estacionar?",
        answer:
          "Estamos em localização central em Palmeira dos Índios, de fácil acesso tanto a pé quanto de carro, com vagas disponíveis na rua em frente e estacionamentos próximos à clínica.",
      },
      {
        question: "Qual o horário de atendimento? Vocês atendem urgências?",
        answer:
          "Atendemos de segunda a sexta-feira, das 8h às 18h, e aos sábados, das 8h às 12h. Em casos de dor de dente ou quebra de prótese/dente, reservamos encaixes prioritários no mesmo dia — basta nos chamar pelo WhatsApp.",
      },
    ],
    bottomCta: {
      text: "Ainda tem alguma dúvida específica sobre o seu caso?",
      cta: {
        label: "Falar com nossa equipe no WhatsApp",
        whatsappMessage:
          "Olá! Li as dúvidas frequentes no site e gostaria de falar com a equipe da Clínica Sorriso & Saúde.",
      },
    },
  },

  location: {
    id: "localizacao",
    enabled: true,
    eyebrow: "Onde estamos",
    title: "Venha nos visitar no centro de Palmeira dos Índios",
    subtitle:
      "Fácil acesso para pacientes de toda a cidade e municípios vizinhos do Agreste alagoano.",
    addressLabel: "Endereço",
    hoursLabel: "Horário de atendimento",
    contactLabel: "Telefone e WhatsApp",
    socialLabel: "Redes sociais",
    address: {
      street: "Av. Vieira de Brito, 245 — Sala 02",
      neighborhood: "Centro",
      city: "Palmeira dos Índios",
      state: "AL",
      zipCode: "57600-010",
      reference: "Próximo à Praça da Independência",
      fullDisplay:
        "Av. Vieira de Brito, 245 — Sala 02, Centro, Palmeira dos Índios - AL, 57600-010",
    },
    hours: [
      { days: "Segunda a Sexta", time: "08h às 18h" },
      { days: "Sábado", time: "08h às 12h" },
    ],
    parkingInfo: "Fácil acesso com vagas na rua em frente e estacionamento próximo.",
    map: {
      title: "Localização da Clínica Sorriso & Saúde em Palmeira dos Índios, AL",
      embedUrl:
        "https://www.google.com/maps?q=Palmeira+dos+Indios,+AL&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=Palmeira+dos+Indios+AL",
      directionsLabel: "Ver localização no mapa",
    },
    whatsappCta: {
      label: "Agendar avaliação pelo WhatsApp",
      whatsappMessage:
        "Olá! Vi a localização da Clínica Sorriso & Saúde no site e gostaria de agendar uma consulta.",
    },
  },

  footer: {
    description:
      "Cuidado odontológico e estética facial humanizados em Palmeira dos Índios, AL. Atendimento com hora marcada e transparência em cada etapa.",
    quickLinksTitle: "Navegação",
    contactTitle: "Contato",
    hoursTitle: "Horários",
    copyrightYear: 2026,
    copyrightSuffix: "Todos os direitos reservados.",
    credits: {
      enabled: true,
      prefix: "Desenvolvido por",
      authorName: "Samuel Jonas",
      authorUrl: "https://github.com",
    },
  },
};

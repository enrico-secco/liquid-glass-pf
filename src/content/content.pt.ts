/**
 * pt-BR counterpart of content.ts. Same shape (enforced by the `Content`
 * type), same facts — only the language changes. Tech terms stay in
 * English where Brazilian engineers use them that way.
 */
import { site as enSite } from "@/content/content";
import type { Content } from "@/content/i18n";

export const content: Content = {
  site: {
    ...enSite,
    role: "Engenheiro Frontend Sênior",
    statement:
      "Construo interfaces onde engenharia, performance e experiência de produto se encontram.",
    description:
      "Engenheiro Frontend Sênior com mais de 6 anos de experiência em React, TypeScript e GraphQL — à frente da modernização de frontends, liderando iniciativas técnicas e contribuindo com arquiteturas escaláveis para sistemas críticos de negócio.",
    nav: [
      { label: "Projetos", href: "#work" },
      { label: "Experiência", href: "#experience" },
      { label: "Sobre", href: "#about" },
      { label: "Contato", href: "#contact" },
    ],
  },

  hero: {
    currently: "Wiley",
    location: "Brasil · Remoto",
    stack: ["React", "TypeScript", "Next.js", "GraphQL"],
    stats: [
      { value: "6+", label: "anos construindo para a web" },
      { value: "90%", label: "menos custo operacional no ecommerce da Wiley" },
    ],
  },

  projects: [
    {
      id: "wiley-replatform",
      index: "01",
      title: "Replatform do ecommerce da Wiley",
      description:
        "Funcionalidades-chave da nova loja de uma empresa global de publicações, educação e pesquisa — construídas com React, Node e GraphQL.",
      role: "Engenheiro frontend",
      tech: ["React", "Node.js", "GraphQL"],
      impact: "90% menos custos operacionais e 10% de aumento na receita.",
      layout: "full",
      caseStudy: {
        problem:
          "A plataforma de ecommerce legada da Wiley era cara de operar e lenta para evoluir.",
        challenge:
          "Trocar a plataforma de fluxos de compra críticos para o negócio sem afetar uma loja global em produção.",
        decision:
          "Uma stack moderna com React + Node + GraphQL, com as suítes E2E refatoradas em Cypress e Playwright para manter a migração segura.",
        implementation:
          "Entreguei funcionalidades-chave da loja, fiz mentoria de Quality Engineers e reduzi o tempo do pipeline de E2E em mais de 60%; ambientes locais em Docker com comandos Make levaram o setup de 1 hora para 20 minutos.",
        result:
          "Redução de 90% nos custos operacionais e aumento de 10% na receita.",
      },
      placeholder: false,
    },
    {
      id: "health-plan-sales",
      index: "02",
      title: "Plataforma de venda online de planos de saúde",
      description:
        "Uma experiência de compra de ponta a ponta para planos de saúde na Solus Saúde — da escolha do plano ao pagamento.",
      role: "Liderei o desenvolvimento",
      tech: ["React", "TypeScript", "Node.js"],
      impact: "Aumento de 15% nas vendas de planos de saúde.",
      layout: "split",
      caseStudy: {
        problem:
          "Comprar um plano de saúde dependia de processos de compra lentos e manuais.",
        challenge:
          "Desenhar um fluxo de compra confiável o bastante para um produto de saúde regulado — pagamentos incluídos.",
        decision:
          "Um frontend moderno em React + TypeScript, apoiado por uma nova solução de processamento de cartão de crédito.",
        implementation:
          "Liderei o desenvolvimento da plataforma e construí a integração de pagamentos que reduziu os problemas com pagamento em 30%.",
        result:
          "15% mais vendas de planos de saúde e uma experiência de compra mais fluida.",
      },
      placeholder: false,
    },
    {
      id: "legacy-modernization",
      index: "03",
      title: "Modernização de uma aplicação web legada",
      description:
        "Refatoração de uma aplicação legada para uma stack moderna em React + TypeScript — performance, consistência de UI e manutenibilidade.",
      role: "Engenheiro fullstack",
      tech: ["React", "TypeScript", "Node.js"],
      impact: "20% mais vendas e 30% menos chamados de suporte.",
      layout: "split-reverse",
      caseStudy: {
        problem:
          "Uma aplicação web legada prejudicava a performance e a consistência da UI, e sobrecarregava o suporte.",
        challenge: "Refatorar em produção enquanto o negócio continuava vendendo.",
        decision:
          "Migração incremental para React + TypeScript, com a arquitetura de reembolso reconstruída do zero.",
        implementation:
          "Refatorei a aplicação e reconstruí o fluxo de reembolso, eliminando gargalos de performance e aumentando a confiabilidade do sistema em 20%.",
        result: "Aumento de 20% nas vendas e queda de 30% nos chamados de suporte.",
      },
      placeholder: false,
    },
  ],

  experience: [
    {
      company: "Wiley",
      role: "Engenheiro de Software Frontend",
      period: "2023 — Atual",
      summary:
        "Replatform do ecommerce de uma líder global em publicações, educação e pesquisa — React, Node e GraphQL em fluxos de compra críticos para o negócio. Remoto.",
      stack: ["React", "TypeScript", "GraphQL", "Node.js"],
      highlights: [
        "Contribuí com funcionalidades-chave para o replatform do ecommerce da Wiley (React, Node, GraphQL), reduzindo os custos operacionais em 90% e aumentando a receita em 10%.",
        "Fiz mentoria de Quality Engineers e refatorei suítes E2E em Cypress e Playwright, reduzindo o tempo de execução do pipeline em mais de 60%.",
        "Simplifiquei o desenvolvimento local com ambientes Docker e comandos Make customizados — o setup caiu de 1 hora para 20 minutos.",
        "Liderei a modernização de JavaScript → TypeScript, melhorando a manutenibilidade do código em 20% e aumentando a cobertura de testes unitários com Jest.",
        "Escrevi Technical Design Documents que guiaram a implementação de três discoveries técnicas bem-sucedidas.",
      ],
    },
    {
      company: "Solus Saúde",
      role: "Engenheiro de Software Fullstack",
      period: "2021 — 2023",
      summary:
        "Health-tech em Londrina: plataforma de vendas, pagamentos e modernização de sistemas críticos para operadoras de planos de saúde.",
      stack: ["React", "TypeScript", "Node.js", "Delphi"],
      highlights: [
        "Liderei o desenvolvimento de uma plataforma de venda online de planos de saúde, melhorando a experiência de compra — aumento de 15% nas vendas.",
        "Refatorei uma aplicação web legada para uma stack moderna em React + TypeScript: 20% mais vendas e 30% menos chamados de suporte.",
        "Desenvolvi uma nova solução de processamento de cartão de crédito, reduzindo os problemas com pagamento em 30%.",
        "Reconstruí a arquitetura de reembolso, eliminando gargalos de performance e aumentando a confiabilidade em 20%.",
      ],
    },
    {
      company: "UniFil — Centro Universitário Filadélfia",
      role: "Desenvolvedor Frontend · Estágio",
      period: "2020",
      summary:
        "Estágio no departamento de TI, desenvolvendo aplicações web e mobile para uso acadêmico e institucional em Londrina.",
      stack: ["React", "Spring Boot"],
      highlights: [
        "Modernizei um sistema legado de votação eletrônica — de Class Components para Functional Components com React Hooks, melhorando a manutenibilidade.",
        "Aumentei em 75% a eficiência do processamento de dados ao automatizar a importação de candidatos com Spring Boot, substituindo o upload de CSV.",
      ],
    },
  ],

  engineering: [
    {
      category: "Frontend",
      items: ["React", "TypeScript", "Next.js", "React Native", "GraphQL", "TailwindCSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "PostgreSQL", "Prisma", "REST"],
    },
    {
      category: "Qualidade",
      items: ["Playwright", "Cypress", "Jest", "TDD"],
    },
    {
      category: "DevOps",
      items: ["Docker", "Nginx", "GitHub Actions", "CI/CD"],
    },
  ],

  about: {
    lead: "Me importo com a parte do software que as pessoas de fato tocam.",
    body: [
      "Engenheiro frontend sênior com mais de 6 anos em React, TypeScript e GraphQL — à frente da modernização de frontends, liderando iniciativas técnicas e entregando arquiteturas escaláveis para sistemas críticos de negócio.",
      "Fora do código, organizo meetups de tecnologia no Google Developers Group Londrina, ajudando desenvolvedores locais a compartilhar conhecimento.",
    ],
    facts: [
      {
        label: "Formação",
        value: "Bacharelado em Engenharia de Software — UniFil (2019–2023)",
      },
      { label: "Idiomas", value: "Inglês (C1) · Português (nativo)" },
      { label: "Comunidade", value: "Organizador @ GDG Londrina (2024 — atual)" },
      { label: "Base", value: "Brasil · Remoto" },
    ],
  },

  ui: {
    language: {
      switchTo: "EN",
      switchLabel: "Read in English",
    },
    sections: {
      work: "Projetos selecionados",
      engineering: "Engenharia",
      experience: "Experiência",
      about: "Sobre",
    },
    hero: {
      cta: "Ver projetos",
      contact: "Fale comigo",
      currently: "Atualmente",
      basedIn: "Localização",
      lens: "lente decorativa",
    },
    work: {
      cursor: "Ver projeto →",
      viewCaseStudy: "Ver estudo de caso",
      readCaseStudy: "Ler estudo de caso",
      closeCaseStudy: "Fechar estudo de caso",
      caseStudyRows: {
        problem: "Problema",
        challenge: "Desafio",
        decision: "Decisão",
        implementation: "Implementação",
        result: "Resultado",
      },
    },
    experience: {
      cursorOpen: "Destaques →",
      cursorClose: "Fechar",
      keyContributions: "Principais contribuições",
    },
    contact: {
      prompt: "Tem um projeto em mente?",
      cv: "CV",
      closing: ["Vamos criar", "algo", "incrível."],
    },
    variants: {
      label: "Variante de design",
      glass: "Liquid Glass — escuro · editorial · óptico",
      memphis: "Neo-Memphis — vibrante · geométrico · lúdico",
    },
  },
};

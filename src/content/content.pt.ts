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
      "Desenvolvo interfaces web e cuido para que carreguem rápido e sejam agradáveis de usar.",
    description:
      "Engenheiro Frontend Sênior com mais de 6 anos de React, TypeScript e GraphQL, hoje no replatform do ecommerce da Wiley. Antes, atuou em plataformas de health-tech na Solus Saúde.",
    nav: [
      { label: "Projetos", href: "#work" },
      { label: "Clientes", href: "#client-work" },
      { label: "Experiência", href: "#experience" },
      // Escondido abaixo de `sm`, como no inglês.
      { label: "Sobre", href: "#about", hideOnMobile: true },
      { label: "Contato", href: "#contact" },
    ],
  },

  hero: {
    currently: "Wiley",
    location: "Brasil · Remoto",
    stack: ["React", "TypeScript", "Next.js", "GraphQL"],
    stats: [
      { value: "6+", label: "anos de desenvolvimento web" },
      { value: "90%", label: "menos custo operacional no ecommerce da Wiley" },
    ],
  },

  projects: [
    {
      id: "wiley-replatform",
      index: "01",
      title: "Replatform do ecommerce da Wiley",
      description:
        "Funcionalidades da nova loja online da Wiley, a empresa de publicações, educação e pesquisa, feitas com React, Node e GraphQL.",
      role: "Engenheiro frontend",
      tech: ["React", "Node.js", "GraphQL"],
      impact: "90% menos custo operacional e 10% mais receita.",
      layout: "full",
      caseStudy: {
        problem:
          "A plataforma de ecommerce legada da Wiley era cara de operar e lenta para evoluir.",
        challenge:
          "Levar os fluxos de compra para uma nova plataforma com a loja global funcionando.",
        decision:
          "Uma stack com React, Node e GraphQL. Refatorei as suítes E2E em Cypress e Playwright para que cada etapa da migração fosse testada.",
        implementation:
          "Entreguei funcionalidades da loja e fui mentor de Quality Engineers. O pipeline de E2E ficou mais de 60% mais rápido, e ambientes Docker com comandos Make reduziram o setup local de 1 hora para 20 minutos.",
        result:
          "O custo operacional caiu 90% e a receita cresceu 10%.",
      },
      placeholder: false,
    },
    {
      id: "health-plan-sales",
      index: "02",
      title: "Plataforma de venda online de planos de saúde",
      description:
        "Compra online de planos de saúde na Solus Saúde, da escolha do plano ao pagamento.",
      role: "Liderança do desenvolvimento",
      tech: ["React", "TypeScript", "Node.js"],
      impact: "Aumento de 15% nas vendas de planos de saúde.",
      layout: "split",
      caseStudy: {
        problem:
          "Comprar um plano de saúde envolvia etapas lentas e manuais.",
        challenge:
          "Plano de saúde é um produto regulado, e o fluxo precisava aceitar pagamento com cartão de forma confiável.",
        decision:
          "Um frontend em React e TypeScript sobre um novo serviço de processamento de cartão de crédito.",
        implementation:
          "Liderei o desenvolvimento e fiz a integração de pagamentos, que reduziu os problemas com pagamento em 30%.",
        result:
          "As vendas de planos subiram 15% e a compra ficou mais simples.",
      },
      placeholder: false,
    },
    {
      id: "legacy-modernization",
      index: "03",
      title: "Modernização de uma aplicação web legada",
      description:
        "Uma aplicação web legada reescrita em React e TypeScript para resolver a performance, a UI inconsistente e o custo de manutenção.",
      role: "Engenheiro fullstack",
      tech: ["React", "TypeScript", "Node.js"],
      impact: "20% mais vendas e 30% menos chamados de suporte.",
      layout: "split-reverse",
      caseStudy: {
        problem:
          "Uma aplicação web legada era lenta, tinha UI inconsistente e gerava um fluxo constante de chamados de suporte.",
        challenge: "Refatorar em produção enquanto o negócio continuava vendendo.",
        decision:
          "Migrar para React e TypeScript aos poucos e refazer do zero a arquitetura de reembolso.",
        implementation:
          "O novo fluxo de reembolso acabou com os gargalos de performance e deixou o sistema 20% mais confiável.",
        result: "As vendas subiram 20% e os chamados de suporte caíram 30%.",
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
        "Replatform do ecommerce da Wiley, a empresa de publicações, educação e pesquisa. React, Node e GraphQL nos fluxos de compra. Remoto.",
      stack: ["React", "TypeScript", "GraphQL", "Node.js"],
      highlights: [
        "Entreguei funcionalidades importantes do replatform do ecommerce da Wiley (React, Node, GraphQL). O custo operacional caiu 90% e a receita subiu 10%.",
        "Fui mentor de Quality Engineers e refatorei suítes E2E em Cypress e Playwright, o que reduziu o tempo do pipeline em mais de 60%.",
        "Reduzi o setup local de 1 hora para 20 minutos com ambientes Docker e comandos Make próprios.",
        "Liderei a migração de JavaScript para TypeScript, que melhorou a manutenibilidade do código em 20% e aumentou a cobertura de testes unitários com Jest.",
        "Escrevi os Technical Design Documents que guiaram a implementação de três discoveries técnicas bem-sucedidas.",
      ],
    },
    {
      company: "Solus Saúde",
      role: "Engenheiro de Software Fullstack",
      period: "2021 — 2023",
      summary:
        "Health-tech de Londrina que desenvolve sistemas para operadoras de planos de saúde. Trabalhei na plataforma de vendas, em pagamentos e na modernização de sistemas legados.",
      stack: ["React", "TypeScript", "Node.js", "Delphi"],
      highlights: [
        "Liderei o desenvolvimento de uma plataforma de venda online de planos de saúde. As vendas subiram 15%.",
        "Reescrevi uma aplicação web legada em React e TypeScript: 20% mais vendas e 30% menos chamados de suporte.",
        "Desenvolvi um novo serviço de processamento de cartão de crédito, que reduziu os problemas com pagamento em 30%.",
        "Refiz a arquitetura de reembolso, o que acabou com gargalos de performance e aumentou a confiabilidade em 20%.",
      ],
    },
    {
      company: "UniFil — Centro Universitário Filadélfia",
      role: "Desenvolvedor Frontend · Estágio",
      period: "2020",
      summary:
        "Estágio no departamento de TI, com aplicações web e mobile para uso acadêmico e institucional em Londrina.",
      stack: ["React", "Spring Boot"],
      highlights: [
        "Migrei um sistema legado de votação eletrônica de class components para function components com React Hooks, o que facilitou a manutenção.",
        "Automatizei a importação de candidatos com Spring Boot no lugar do upload de CSV, e o processamento de dados ficou 75% mais eficiente.",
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
    lead: "O que mais me interessa é a parte do software que as pessoas de fato usam.",
    body: [
      "Trabalho há mais de 6 anos com React, TypeScript e GraphQL, quase sempre modernizando frontends antigos e liderando a parte técnica de projetos críticos para o negócio.",
      "Também organizo os meetups do GDG Londrina e desenvolvo sites para empresas locais.",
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
      basedIn: "Onde estou",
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
      closing: ["Vamos tirar", "sua ideia", "do papel."],
    },
    variants: {
      label: "Variante de design",
      glass: "Liquid Glass — escuro · editorial · óptico",
      memphis: "Neo-Memphis — vibrante · geométrico · lúdico",
    },
  },
};

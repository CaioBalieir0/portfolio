export interface ProjectMeta {
  slug: string;
  description?: { pt: string; en: string };
  screenshot?: string;
}

export const highlightedProjects: ProjectMeta[] = [
  {
    slug: 'portfolio',
    description: {
      pt: 'Portfólio pessoal desenvolvido em Vue com Vite, TypeScript e TailwindCSS. Suporte a dois idiomas (PT/EN), animações com VueUse Motion e integração com a API do GitHub.',
      en: 'Personal portfolio built with Vue, Vite, TypeScript and TailwindCSS. Bilingual support (PT/EN), animations with VueUse Motion and GitHub API integration.',
    },
    screenshot: '/projects/portfolio.png',
  },
  {
    slug: 'tcc',
    description: {
      pt: 'TCC: benchmark comparando PostgreSQL, CockroachDB, MongoDB e Redis sob condições controladas com Docker Compose — mesmos limites de CPU/memória para todos os containers.',
      en: "Bachelor's thesis: benchmark comparing PostgreSQL, CockroachDB, MongoDB and Redis under controlled Docker Compose conditions — same CPU/memory limits across all containers.",
    },
    screenshot: '/projects/tcc.png',
  },
  {
    slug: 'todolist',
    description: {
      pt: 'Desafio técnico para transição de QA para Dev: app full stack em monorepo Turborepo com NestJS + Prisma no backend e React + TanStack Router + ShadCN no frontend.',
      en: 'Technical challenge for QA-to-Dev transition: full stack monorepo app (Turborepo) with NestJS + Prisma on the backend and React + TanStack Router + ShadCN on the frontend.',
    },
    screenshot: '/projects/todolist.png',
  },
  {
    slug: 'web3-betTeam',
    description: {
      pt: 'DApp de apostas esportivas on-chain: smart contract em Solidity na rede Ethereum gerencia apostas, registra resultados e libera prêmios. Interface em Next.js conectada via carteira.',
      en: 'On-chain sports betting DApp: Solidity smart contract on Ethereum manages bets, records results and releases prizes. Next.js frontend connects via wallet.',
    },
    screenshot: '/projects/web3.png',
  },
];

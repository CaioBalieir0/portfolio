export interface ProjectMeta {
  slug: string
  description?: { pt: string; en: string }
  screenshot?: string
}

export const highlightedProjects: ProjectMeta[] = [
  {
    slug: 'tcc',
    description: {
      pt: 'TCC: benchmark comparando PostgreSQL, CockroachDB, MongoDB e Redis sob condições controladas com Docker Compose — mesmos limites de CPU/memória para todos os containers.',
      en: "Bachelor's thesis: benchmark comparing PostgreSQL, CockroachDB, MongoDB and Redis under controlled Docker Compose conditions — same CPU/memory limits across all containers.",
    },
    screenshot: '/vsc.png',
  },
  {
    slug: 'todolist-infinitybase',
    description: {
      pt: 'Desafio técnico para transição de QA para Dev: app full stack em monorepo Turborepo com NestJS + Prisma no backend e React + TanStack Router + ShadCN no frontend.',
      en: 'Technical challenge for QA-to-Dev transition: full stack monorepo app (Turborepo) with NestJS + Prisma on the backend and React + TanStack Router + ShadCN on the frontend.',
    },
    screenshot: '/vsc.png',
  },
  {
    slug: 'web3-betTeam',
    description: {
      pt: 'DApp de apostas esportivas on-chain: smart contract em Solidity na rede Ethereum gerencia apostas, registra resultados e libera prêmios. Interface em Next.js conectada via carteira.',
      en: 'On-chain sports betting DApp: Solidity smart contract on Ethereum manages bets, records results and releases prizes. Next.js frontend connects via wallet.',
    },
    screenshot: '/vsc.png',
  },
]

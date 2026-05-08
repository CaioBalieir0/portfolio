export interface SkillCategory {
  name: { pt: string; en: string }
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: { pt: 'Backend', en: 'Backend' },
    skills: ['TypeScript', 'Node.js', 'Fastify', 'Express', 'Bun', 'Elysia', 'NestJS', 'Java', 'Spring Boot', 'REST APIs', 'Clean Architecture', 'JWT', 'Zod', 'Redis', 'BullMQ', 'RabbitMQ'],
  },
  {
    name: { pt: 'Frontend', en: 'Frontend' },
    skills: ['React', 'Vue', 'Vite', 'TanStack Query', 'TanStack Router', 'TailwindCSS', 'ShadCN/ui', 'Chakra UI', 'Redux', 'PWA', 'Dexie.js'],
  },
  {
    name: { pt: 'ORM & Banco de Dados', en: 'ORM & Databases' },
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Drizzle ORM', 'TypeORM', 'Prisma ORM'],
  },
  {
    name: { pt: 'Cloud / DevOps', en: 'Cloud / DevOps' },
    skills: ['AWS Lambda', 'AWS Lex', 'ECS Fargate', 'CloudWatch', 'AWS SES', 'Docker', 'CI/CD', 'GitHub Actions'],
  },
  {
    name: { pt: 'Testes & QA', en: 'Testing & QA' },
    skills: ['Jest', 'Playwright', 'TDD', 'Vitest', 'Testes E2E', 'Testes de Integração'],
  },
  {
    name: { pt: 'Bots & Integrações', en: 'Bots & Integrations' },
    skills: ['Twilio', 'WhatsApp', 'Webhooks', 'Asaas', 'Resend', 'EmailJS'],
  },
  {
    name: { pt: 'Observabilidade', en: 'Observability' },
    skills: ['OpenTelemetry', 'Jaeger', 'AWS X-Ray', 'Metabase'],
  },
  {
    name: { pt: 'Web3', en: 'Web3' },
    skills: ['Solidity', 'Ethereum', 'Fuel Blockchain', 'Smart Contracts'],
  },
]

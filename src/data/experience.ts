export interface ExperienceEntry {
	company: string;
	role: { pt: string; en: string };
	period: { start: string; end: string | null };
	description: { pt: string; en: string };
	technologies: string[];
	type: "fulltime" | "freelance";
}

export const experience: ExperienceEntry[] = [
	{
		company: "Lumen Foundation",
		role: {
			pt: "Dev Full Stack & Responsável Técnico",
			en: "Full Stack Dev & Tech Lead",
		},
		period: { start: "Fev/2026", end: null },
		description: {
			pt: "Arquiteto principal de plataforma web para fundação social que apoia crianças em Moçambique. Defini stack, modelagem de dados, autenticação, segurança e workflow de desenvolvimento assistido por IA. Desenvolvi funcionalidades full stack (doações, área do doador, painel admin) e orientei outro desenvolvedor via code reviews.",
			en: "Lead architect of a web platform for a social foundation supporting children in Mozambique. Defined stack, data modeling, auth, security and AI-assisted development workflow. Built full stack features (donations, donor area, admin panel) and mentored another developer through code reviews.",
		},
		technologies: [
			"React",
			"Vite",
			"TypeScript",
			"Fastify",
			"Drizzle ORM",
			"MySQL",
			"JWT",
			"TDD",
			"Jest",
			"Docker",
			"OpenTelemetry",
			"Asaas",
			"Resend",
			"Twilio",
			"Render",
			"Supabase",
		],
		type: "freelance",
	},
	{
		company: "InfinityBase",
		role: {
			pt: "Desenvolvedor Full Stack Júnior",
			en: "Junior Full Stack Developer",
		},
		period: { start: "Out/2025", end: "Maio/2026" },
		description: {
			pt: "Atuação dual em dois ecossistemas distintos. No fintech/automotivo (CarroPago/Renave): chatbots de pagamento via WhatsApp com AWS Lambda + Lex + Twilio, APIs REST em TypeScript com Redis/BullMQ e backoffices React com React Query. No governamental (Bauhaus — Ambiental, Higea, Geo): refatoração de sistemas legados JS, PWA offline-first e geração assíncrona de PDFs.",
			en: "Dual role across two distinct ecosystems. In fintech/automotive (CarroPago/Renave): WhatsApp payment chatbots with AWS Lambda + Lex + Twilio, TypeScript REST APIs with Redis/BullMQ and React backoffices with React Query. In government (Bauhaus — Ambiental, Higea, Geo): legacy JS refactoring, offline-first PWA and async PDF generation.",
		},
		technologies: [
			"TypeScript",
			"Bun",
			"Express",
			"React",
			"AWS Lambda",
			"AWS Lex",
			"Twilio",
			"Redis",
			"BullMQ",
			"PostgreSQL",
			"Docker",
			"ECS Fargate",
			"PWA",
			"Dexie.js",
		],
		type: "fulltime",
	},
	{
		company: "InfinityBase",
		role: { pt: "Analista de QA", en: "QA Analyst" },
		period: { start: "Mar/2025", end: "Out/2025" },
		description: {
			pt: "Testes automatizados E2E com Playwright em sistemas fintech, governamentais e Web3. No Bako ID, integrei Playwright com a Fuel Blockchain para validar o vínculo entre identidades e endereços de carteira. Configurei pipelines CI/CD com GitHub Actions.",
			en: "E2E automated testing with Playwright across fintech, government and Web3 systems. On Bako ID, integrated Playwright with Fuel Blockchain to validate the link between identities and wallet addresses. Set up CI/CD pipelines with GitHub Actions.",
		},
		technologies: [
			"Playwright",
			"TypeScript",
			"JavaScript",
			"GitHub Actions",
			"Fuel Blockchain",
		],
		type: "fulltime",
	},
	{
		company: "Velaplast",
		role: { pt: "Auxiliar de Compras", en: "Purchasing Assistant" },
		period: { start: "Set/2024", end: "Mar/2025" },
		description: {
			pt: "Primeira experiência profissional em rotinas administrativas e operacionais de compras: organização, atenção a detalhes e comunicação com fornecedores.",
			en: "First professional experience in administrative and operational purchasing routines: organization, attention to detail and supplier communication.",
		},
		technologies: [],
		type: "fulltime",
	},
];

import { GraduationCap, MapPin, Languages } from 'lucide-vue-next';
import type { Component } from 'vue';
import LinuxIcon from '@/components/Icons/LinuxIcon.vue';

export interface Curiosity {
  icon: Component | string;
  label: { pt: string; en: string };
}

export const personal = {
  name: 'Caio Balieiro Mariano',
  title: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
  tagline: {
    pt: 'Construindo sistemas reais com TypeScript, Node.js e React.',
    en: 'Building real-world systems with TypeScript, Node.js and React.',
  },
  bio: {
    pt: 'Desenvolvedor Full Stack Júnior com experiência prática em construção e manutenção de sistemas reais. Já atuei como arquiteto principal em projeto freelancer end-to-end, como desenvolvedor em fintech automotiva com chatbots de pagamento via WhatsApp e APIs REST, e como QA com automação E2E em sistemas Web3 e governamentais. Gosto de tomar decisões técnicas com responsabilidade e colaborar em equipe.',
    en: 'Junior Full Stack Developer with hands-on experience building and maintaining real-world systems. I have worked as lead architect on a freelance end-to-end project, as a developer in automotive fintech with WhatsApp payment chatbots and REST APIs, and as a QA engineer with E2E automation in Web3 and government systems. I enjoy making technical decisions responsibly and collaborating with teams.',
  },
  location: 'Guaratinguetá, SP — Brasil',
  email: 'caiobalieiro676@gmail.com',
  github: 'https://github.com/CaioBalieir0',
  linkedin: 'https://www.linkedin.com/in/caio-balieiro/',
  curiosities: [
    {
      icon: LinuxIcon,
      label: { pt: 'Apaixonado por Linux', en: 'Linux enthusiast' },
    },
    {
      icon: Languages,
      label: { pt: 'Inglês intermediário', en: 'Intermediate English' },
    },
    {
      icon: MapPin,
      label: {
        pt: 'Guaratinguetá, SP — Brasil',
        en: 'Guaratinguetá, SP — Brazil',
      },
    },
    {
      icon: GraduationCap,
      label: {
        pt: 'Formado em ADS — FATEC Guaratinguetá',
        en: 'ADS degree — FATEC Guaratinguetá',
      },
    },
  ] satisfies Curiosity[],
};

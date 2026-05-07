export interface CertificateEntry {
  title: { pt: string; en: string }
  institution: string
  date: string
  type: 'degree' | 'certificate'
}

export const certificates: CertificateEntry[] = [
  {
    title: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis and Development' },
    institution: 'FATEC Guaratinguetá',
    date: 'Fev/2023 – Fev/2026',
    type: 'degree',
  },
  {
    title: { pt: 'Fundamentos da Rede', en: 'Networking Fundamentals' },
    institution: 'Cisco Networking Academy',
    date: 'Jul/2025',
    type: 'certificate',
  },
  {
    title: { pt: 'IT Essentials: PC Hardware and Software', en: 'IT Essentials: PC Hardware and Software' },
    institution: 'Cisco Networking Academy',
    date: 'Jun/2023',
    type: 'certificate',
  },
]

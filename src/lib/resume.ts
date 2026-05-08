const PORTUGUESE_RESUME_PATH = '/cv/Curriculo_Caio_Balieiro.pdf';
const ENGLISH_RESUME_PATH = '/cv/caio_balieiro_resume_en.pdf';

export function getResumePath(locale: string) {
  return locale === 'pt' ? PORTUGUESE_RESUME_PATH : ENGLISH_RESUME_PATH;
}

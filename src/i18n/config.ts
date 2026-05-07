import { createI18n } from 'vue-i18n';
import pt from './locales/pt.json';
import en from './locales/en.json';

const savedLang = localStorage.getItem('portfolio-lang') ?? 'pt';

const i18n = createI18n({
  legacy: false,
  locale: savedLang,
  fallbackLocale: 'pt',

  messages: {
    pt,
    en,
  },
});

export default i18n;

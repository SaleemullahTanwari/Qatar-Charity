
import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

const updateDocumentLanguage = (lng) => {
  const language = lng?.startsWith('ur') ? 'ur' : 'en';
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
};

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'ur'],
    defaultNS: 'translation',
    ns: ['translation', 'contact', 'home', 'dashboard'],
    load: 'languageOnly',
    nonExplicitSupportedLngs: false,
    fallbackNS: 'translation',

    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },

    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },

    react: {
      useSuspense: true,
    },

    interpolation: {
      escapeValue: false,
    },

    debug: false,
  })
  .then(() => updateDocumentLanguage(i18n.resolvedLanguage || i18n.language));

i18n.on('languageChanged', updateDocumentLanguage);

export default i18n;

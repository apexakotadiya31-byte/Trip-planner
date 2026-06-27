import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Placeholder translations to prevent "File Not Found" errors
const resources = {
  en: {
    translation: {
      "explore": "Explore",
      "create_trip": "Create Trip",
      "my_trips": "My Trips",
      "welcome": "Discover Your Next Great Adventure"
    }
  },
  fr: {
    translation: {
      "explore": "Explorer",
      "create_trip": "Créer un voyage",
      "my_trips": "Mes voyages",
      "welcome": "Découvrez votre prochaine grande aventure"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('i18nextLng') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
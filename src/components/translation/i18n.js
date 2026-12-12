/**
 * EventSpot localisation setup.
 *
 * The application is English-only. i18next is retained as the single source of
 * user-facing copy (see ./en.json) so that text stays centralised and
 * consistent across pages.
 */
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enTranslation from "./en.json";

i18n.use(initReactI18next).init({
  resources: { en: { translation: enTranslation } },
  lng: "en",
  fallbackLng: "en",
  supportedLngs: ["en"],
  debug: false,
  interpolation: {
    escapeValue: false, // React already escapes rendered values
  },
});

document.documentElement.lang = "en";

export default i18n;

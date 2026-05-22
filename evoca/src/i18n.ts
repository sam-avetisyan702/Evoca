import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  am: {
    translation: {
      loans: "Վարկեր",
      cards: "Քարտեր",
      deposits: "Ավանդներ",
      details: "Մանրամասն",
      back: "Հետ վերադառնալ",
      allNews: "Բոլոր նորությունները",
    },
  },
  en: {
    translation: {
      loans: "Loans",
      cards: "Cards",
      deposits: "Deposits",
      details: "Details",
      back: "Back",
      allNews: "All News",
    },
  },
  ru: {
    translation: {
      loans: "Кредиты",
      cards: "Карты",
      deposits: "Вклады",
      details: "Подробнее",
      back: "Назад",
      allNews: "Все новости",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("appLang") || "am",
  fallbackLng: "am",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

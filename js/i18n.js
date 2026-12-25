const PROFILE_DATA = {
  gamedev: {
    ru: {
      role: "Unity-разработчик / C# программист",
      bio: "Разрабатываю игры на Unity (WebGL, мобильные и ПК-проекты), пишу сетевой код на C# / .NET и создаю 3D-ассеты.",
      resumeLabel: "Скачать резюме (PDF)",
      resumeUrl: "assets/docs/Pavel_Aleksandrov_GameDev.pdf"
    },
    en: {
      role: "Unity Developer / C# Programmer",
      bio: "I build Unity games (WebGL, mobile, and PC), engineer custom C# / .NET netcode, and create 3D assets.",
      resumeLabel: "Download CV (PDF)",
      resumeUrl: "assets/docs/Pavel_Aleksandrov_GameDev.pdf"
    }
  },
  teaching: {
    ru: {
      role: "Преподаватель робототехники, 3D-моделирования и программирования",
      bio: "Обучаю детей и подростков программированию игр, схемотехнике на Arduino, LEGO-робототехнике и 3D-печати.",
      resumeLabel: "Скачать резюме на английском (PDF)",
      resumeUrl: "assets/docs/Pavel_Aleksandrov_Teaching_EN.pdf"
    },
    en: {
      role: "Robotics, 3D Modeling & Coding Educator",
      bio: "Teaching game development, Arduino electronics, LEGO robotics, and 3D printing to students.",
      resumeLabel: "Download Teaching CV (PDF)",
      resumeUrl: "assets/docs/Pavel_Aleksandrov_Teaching_EN.pdf"
    }
  },
   students: {
    ru: {
      role: "Проекты учеников",
      bio: "Игры на Unity, 3D-модели и панорамные видео 360°, созданные учениками на занятиях. Выберите фамилию автора ниже для фильтрации.",
       resumeLabel: "Наша группа ВКонтакте",
      resumeUrl: "https://vk.ru/craftszr"
    },
    en: {
      role: "Student projects",
      bio: "Unity games, 3D models, and 360° panoramic videos created by my students. Filter by student surname below.",
      resumeLabel: "Our VK Community",
      resumeUrl: "https://vk.ru/craftszr"
    }
  }
};

const UI_DICT = {
  ru: {
    emptyList: "Проекты скоро появятся...",
    readMore: "Читать далее",
    showLess: "Свернуть"
  },
  en: {
    emptyList: "Projects coming soon...",
    readMore: "Read more",
    showLess: "Show less"
  }
};

const CATEGORY_NAMES = {
  all: { ru: "Все проекты", en: "All projects" },
  games: { ru: "Игры", en: "Games" },
  models: { ru: "3D-модели", en: "3D Models" },
  robots: { ru: "Роботы", en: "Robots" },
  instructions: { ru: "Инструкции", en: "Instructions" },
  students: { ru: "Проекты учеников", en: "Student projects" }
};

let currentLang = localStorage.getItem("portfolio_lang") ||
  (navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en");

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio_lang", lang);
  document.documentElement.lang = lang;
  if (typeof renderApp === "function") renderApp();
}

function toggleLanguage() {
  setLanguage(currentLang === "ru" ? "en" : "ru");
}



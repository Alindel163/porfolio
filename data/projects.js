// data/projects.js
const PROJECTS_DATA = [
  {
    id: "robot_1",
    // На каких страницах показывать эту карточку:
    pages: ["teaching", "engineering"], // можно указать "gamedev", "teaching", "all"
    category: "robots",

    // Двуязычный заголовок и описание
    title: {
      en: "Planetary gear reducer",
      ru: "Планетарный редуктор"
    },
    description: {
      en: "I had planned to use the planetary gearbox for more powerful manipulator models. For now, a base unit has been created that transforms a standard electric motor into a functional robot joint.",
      ru: "Планировал использовать этот планетарный редуктор для более мощных манипуляторов. Пока создан базовый узел, превращающий обычный электромотор в полноценный сустав робота."
    },

    // Единый плоский список для карусели слева (фото, видео, 3D, WebGL)
    media: [
      { type: "image", src: "assets/Robots/reductor/title.jpg", caption: { en: "Preview", ru: "Общий вид" } },
      { type: "3d",    src: "assets/Robots/reductor/reductor.glb", caption: { en: "Assembly", ru: "Сборка" } },
      { type: "3d",    src: "assets/Robots/reductor/reductor_work.glb", caption: { en: "Work", ru: "В работе" } },
      { type: "video", src: "assets/Robots/reductor/reductor.mp4", caption: { en: "How it works", ru: "Принцип работы" } }
    ],

    // Кнопки справа под описанием (если кнопок нет — оставляем пустой массив [])
    links: [
      { type: "download", url: "assets/Robots/reductor/reductor.glb", label: { en: "Download 3D (.glb)", ru: "Скачать 3D (.glb)" } }
    ]
  },

  {
    id: "robot_7",
    pages: ["teaching"], // Пойдет только на indexteaching.html!
    category: "robots",
    title: {
      en: "My Lego Instructions",
      ru: "Мои инструкции для LEGO"
    },
    description: {
      en: "While working at a children's robotics school, I developed numerous models for LEGO sets. All of them utilize motors and at least one sensor.",
      ru: "Работая в детской школе робототехники, я разработал множество моделей для наборов LEGO. Все они используют моторы и минимум один датчик."
    },
    // Вместо вложенного массива images — просто плоский список слайдов:
    media: [
      { type: "image", src: "assets/Robots/MyLegoInstructions/Knight.jpg" },
      { type: "image", src: "assets/Robots/MyLegoInstructions/Ankilosaur.jpg" },
      { type: "image", src: "assets/Robots/MyLegoInstructions/ballista.jpg" },
      { type: "image", src: "assets/Robots/MyLegoInstructions/excavator.jpg" }
      // ... остальные картинки просто строчками ниже
    ],
    links: []
  },
     // --- ИГРЫ (GAMEDEV) ---
  {
    id: "game_1",
    pages: ["gamedev"],
    category: "games",
    title: {
      en: "Insect colony (HIVE)",
      ru: "Колония насекомых (HIVE)"
    },
    description: {
      en: "Real-Time Resource Gathering Simulation (C# / .NET / WebSockets / Railway). Built from scratch using native C# WebSockets and a custom binary netcode protocol (packets optimized down to 21-25 bytes). Features authoritative server-side world generation, Docker containerization, and 24/7 cloud deployment on Railway (WSS). Controls: WASD to move, Space to gather.",
      ru: "Многопользовательский симулятор сбора ресурсов в реальном времени (C# / .NET / WebSockets / Railway). Написан с нуля на нативных сокетах с кастомным бинарным протоколом (пакеты сжаты до 21–25 байт). Авторитарный сервер в Docker-контейнере развернут на Railway (WSS). Управление: WASD — движение, Пробел — сбор ресурсов."
    },
    media: [
      { type: "image", src: "assets/Games/hive/1.jpg", caption: { en: "Gameplay preview", ru: "Скриншот геймплея" } }
    ],
    links: [
      {
        type: "play",
        url: "assets/Games/hive/index.html",
        newTab: true,
        label: { en: "Play Hive (WebGL)", ru: "Играть в Hive (WebGL)" }
      },
      {
        type: "github",
        url: "https://github.com/Alindel163/hiveServer",
        newTab: true,
        label: { en: "Server Source (GitHub)", ru: "Код сервера (GitHub)" }
      },
      {
        type: "download",
        url: "assets/Games/hive/hiveBuild.zip",
        label: { en: "Windows Client (38 MB)", ru: "Клиент для Windows (38 МБ)" }
      }
    ]
  },

  {
    id: "game_2",
    pages: ["gamedev"],
    category: "games",
    title: {
      en: "Zombie survive game (Beta)",
      ru: "Выживание против зомби (Бета)"
    },
    description: {
      en: "Top-down roguelike developed for web platforms: collect food, rescue puppies, and fight off zombies. Refactored architecture: unified base character script, staggered enemy spawning to prevent frame drops, interface-based damage, and shared UV-mapped materials. Controls: WASD / Arrows / Touch, auto-attack prioritizes enemies.",
      ru: "Roguelike-игра для веб-платформ: собирайте еду, спасайте щенков и отбивайтесь от зомби. Проведен рефакторинг кода: единый базовый класс персонажей, поэтапный спавн врагов без просадок FPS, урон через интерфейсы и общий атлас материалов. Управление: WASD / стрелки / тач, автоатака с приоритетом по врагам."
    },
    media: [
      { type: "image", src: "assets/Games/ucannotSurvive/title.jpg" },
      { type: "image", src: "assets/Games/ucannotSurvive/1.jpg" },
      { type: "image", src: "assets/Games/ucannotSurvive/2.jpg" },
      { type: "image", src: "assets/Games/ucannotSurvive/3.jpg" },
      { type: "image", src: "assets/Games/ucannotSurvive/4.jpg" }
    ],
    links: [
      {
        type: "play",
        url: "assets/Games/ucannotSurvive/index.html",
        newTab: true,
        label: { en: "Play UCannotSurvive", ru: "Играть в UCannotSurvive" }
      }
    ]
  },

  {
    id: "game_3",
    pages: ["gamedev"],
    category: "games",
    title: {
      en: "Magic Tavern",
      ru: "Магическая таверна"
    },
    description: {
      en: "Prototype featuring custom combat mechanics and clean architectural patterns. Currently planned for a complete remake.",
      ru: "Прототип с интересными боевыми механиками и паттернами проектирования. В планах — полноценный ремейк проекта."
    },
    media: [
      { type: "video", src: "assets/Games/MagicTavern/magicTavern.mp4", caption: { en: "Gameplay video", ru: "Видео геймплея" } },
      { type: "image", src: "assets/Games/MagicTavern/magicTavern.jpg" },
      { type: "image", src: "assets/Games/MagicTavern/1.jpg", caption: { en: "Code architecture", ru: "Фрагменты кода" } },
      { type: "image", src: "assets/Games/MagicTavern/2.jpg", caption: { en: "Code architecture", ru: "Фрагменты кода" } },
      { type: "image", src: "assets/Games/MagicTavern/3.jpg", caption: { en: "Code architecture", ru: "Фрагменты кода" } }
    ],
    links: []
  },

  {
    id: "game_4",
    pages: ["gamedev"],
    category: "games",
    title: {
      en: "Crabs Empire",
      ru: "Империя крабов"
    },
    description: {
      en: "One of my earlier projects where I implemented a custom Russian-language command compiler built on top of C#.",
      ru: "Один из моих ранних проектов, в рамках которого я написал собственный компилятор команд на русском языке на базе C#."
    },
    media: [
      { type: "video", src: "assets/Games/CrabsEmpire/CrabsEmpire.mp4", caption: { en: "Gameplay video", ru: "Видео геймплея" } },
      { type: "image", src: "assets/Games/CrabsEmpire/CrabsEmpire.jpg" },
      { type: "image", src: "assets/Games/CrabsEmpire/1.jpg", caption: { en: "Code snippets", ru: "Фрагменты кода" } },
      { type: "image", src: "assets/Games/CrabsEmpire/2.jpg", caption: { en: "Code snippets", ru: "Фрагменты кода" } },
      { type: "image", src: "assets/Games/CrabsEmpire/3.jpg", caption: { en: "Code snippets", ru: "Фрагменты кода" } },
      { type: "image", src: "assets/Games/CrabsEmpire/4.jpg", caption: { en: "Code snippets", ru: "Фрагменты кода" } }
    ],
    links: []
  },
      // --- 3D-МОДЕЛИ (MODELS) ---
  {
    id: "model_1",
    pages: ["gamedev", "teaching"],
    category: "models",
    title: {
      en: "BattleToad (Trellis_2 + Fooocus + hand painting + Mixamo)",
      ru: "Боевая жаба (Trellis_2 + Fooocus + ручная покраска + Mixamo)"
    },
    description: {
      en: "Character for a slasher game.",
      ru: "Персонаж для игры в жанре слэшер."
    },
    media: [
      { type: "3d", src: "assets/Models/toad/toad_1.glb", caption: { en: "Sam (3D Model)", ru: "Сэм (3D-модель)" } },
      { type: "image", src: "assets/Models/toad/toad.jpg", caption: { en: "Render preview", ru: "Рендер" } }
    ]
  },

  {
    id: "model_2",
    pages: ["gamedev", "teaching"],
    category: "models",
    title: {
      en: "Boris, from my game (Sculpting + Hand-keyed animation)",
      ru: "Борис из моей игры (Скульптинг + ручная анимация)"
    },
    description: {
      en: "Character for a shooter game.",
      ru: "Персонаж для шутера."
    },
    media: [
      { type: "3d", src: "assets/Models/Boris/Boris.glb", caption: { en: "Boris (3D Model)", ru: "Борис (3D-модель)" } },
      { type: "image", src: "assets/Models/Boris/boris.jpg", caption: { en: "Preview", ru: "Превью" } }
    ]
  },

  {
    id: "model_3",
    pages: ["gamedev", "teaching"],
    category: "models",
    title: {
      en: "Raw project: Cat (Sculpting + Hand-keyed animation)",
      ru: "Прототип: Кот (Скульптинг + ручная анимация)"
    },
    description: {
      en: "Character for an RPG game.",
      ru: "Персонаж для RPG-игры."
    },
    media: [
      { type: "3d", src: "assets/Models/Cat/cat.glb", caption: { en: "Character (3D Model)", ru: "Персонаж (3D-модель)" } },
      { type: "image", src: "assets/Models/Cat/cat.jpg", caption: { en: "Preview", ru: "Превью" } }
    ]
  },

  {
    id: "model_4",
    pages: ["gamedev", "teaching"],
    category: "models",
    title: {
      en: "Crab (Sculpting + Hand-keyed animation)",
      ru: "Краб (Скульптинг + ручная анимация)"
    },
    description: {
      en: "Character for an economic strategy game.",
      ru: "Персонаж для экономической стратегии."
    },
    media: [
      { type: "3d", src: "assets/Models/Crab/Crab.glb", caption: { en: "Rainbow crab (3D Model)", ru: "Радужный краб (3D-модель)" } },
      { type: "image", src: "assets/Models/Crab/crab.jpg", caption: { en: "Preview", ru: "Превью" } }
    ]
  },

  {
    id: "model_5",
    pages: ["gamedev", "teaching"],
    category: "models",
    title: {
      en: "Characters from 'Fly-Fly Never Cry' (Cube modeling + Hand-keyed animation)",
      ru: "Персонажи из игры 'Fly-Fly Never Cry' (Кубическое моделирование + ручная анимация)"
    },
    description: {
      en: "Characters for a Flappy Bird-style arcade game.",
      ru: "Набор персонажей для аркадной игры в стиле Flappy Bird."
    },
    media: [
      { type: "3d", src: "assets/Models/FlyFlyNeverCry/mouse.glb", caption: { en: "Mouse", ru: "Мышь" } },
      { type: "3d", src: "assets/Models/FlyFlyNeverCry/frog.glb", caption: { en: "Frog", ru: "Лягушка" } },
      { type: "3d", src: "assets/Models/FlyFlyNeverCry/pin.glb", caption: { en: "Pin", ru: "Пин" } },
      { type: "3d", src: "assets/Models/FlyFlyNeverCry/fish.glb", caption: { en: "Fish", ru: "Рыба" } },
      { type: "image", src: "assets/Models/FlyFlyNeverCry/mouse.jpg", caption: { en: "Preview", ru: "Превью" } }
    ]
  },

  {
    id: "model_6",
    pages: ["gamedev", "teaching"],
    category: "models",
    title: {
      en: "Low-poly zombie survival pack",
      ru: "Low-poly пак для зомби-выживания"
    },
    description: {
      en: "Main character and zombie variants. All character animations are compatible with zombies, and vice versa.",
      ru: "Главный герой и несколько видов зомби. Все анимации персонажа подходят для зомби, и наоборот."
    },
    media: [
      { type: "3d", src: "assets/Models/uCannotSurvive/char_anim.glb", caption: { en: "Character", ru: "Персонаж" } },
      { type: "3d", src: "assets/Models/uCannotSurvive/zombie_anim.glb", caption: { en: "Simple zombie", ru: "Обычный зомби" } },
      { type: "3d", src: "assets/Models/uCannotSurvive/zombie_big_anim.glb", caption: { en: "Big zombie", ru: "Большой зомби" } },
      { type: "image", src: "assets/Models/uCannotSurvive/title.jpg", caption: { en: "Preview", ru: "Превью" } }
    ]
  }

];


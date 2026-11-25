const PORTFOLIO_DATA = {
  ru: {
    nav: { about: "О себе", skills: "Навыки", projects: "Проекты", contact: "Контакты" },
    about: {
      title: "О себе",
      lead: "Инженер на стыке электроники, встраиваемых систем, автоматизации и веб-разработки. Собираю устройства, пишу интерфейсы и автоматизирую процессы.",
      chip: { web: "Web", embedded: "Embedded", fpga: "FPGA", iot: "IoT", av: "AV", hw: "Hardware" },
      web: "HTML5, CSS3, Vanilla JS, адаптив, доступность.",
      embedded: "ESP32, STM32, C/C++, FreeRTOS, OTA.",
      fpga: "Verilog, Vivado, цифровая логика.",
      iot: "Home Assistant, Proxmox, автоматизация.",
      av: "Проектирование аудио/видео оборудования.",
      hw: "KiCad, печатные платы, прототипирование."
    },
    skills: {
      title: "Направления и навыки",
      web: { name: "Web Development", items: ["HTML5", "CSS3 (переменные, адаптив)", "Vanilla JS (ES6+)", "localStorage, Fetch API", "Доступность (a11y)"] },
      embedded: { name: "Embedded & FPGA", items: ["ESP32, STM32", "C/C++, FreeRTOS", "OTA-обновления", "Verilog, Vivado", "Цифровая логика"] },
      iot: { name: "IoT & Automation", items: ["Home Assistant", "Proxmox", "MQTT", "Автоматизация дома", "Серверы и виртуализация"] },
      av: { name: "AV & Hardware Engineering", items: ["Проектирование АВ-оборудования", "KiCad, PCB", "Прототипирование", "Схемотехника", "Интеграция систем"] }
    },
    projects: {
      title: "Проекты",
      filter: { all: "Все", web: "Web", embedded: "Embedded", fpga: "FPGA", iot: "IoT", av: "AV / HW" },
      view: "Открыть",
      source: "Исходник"
    },
    contact: {
      title: "Контакты",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email"
    },
    footer: {
      copyright: "© 2026 Портфолио. Все права защищены.",
      lang: "Язык",
      theme: "Тема"
    }
  },
  en: {
    nav: { about: "About", skills: "Skills", projects: "Projects", contact: "Contact" },
    about: {
      title: "About me",
      lead: "Engineer at the intersection of electronics, embedded systems, automation and web development. I build devices, write interfaces and automate processes.",
      chip: { web: "Web", embedded: "Embedded", fpga: "FPGA", iot: "IoT", av: "AV", hw: "Hardware" },
      web: "HTML5, CSS3, Vanilla JS, responsive, accessibility.",
      embedded: "ESP32, STM32, C/C++, FreeRTOS, OTA.",
      fpga: "Verilog, Vivado, digital logic.",
      iot: "Home Assistant, Proxmox, automation.",
      av: "Audio/video equipment design.",
      hw: "KiCad, PCB, prototyping."
    },
    skills: {
      title: "Directions & Skills",
      web: { name: "Web Development", items: ["HTML5", "CSS3 (variables, responsive)", "Vanilla JS (ES6+)", "localStorage, Fetch API", "Accessibility (a11y)"] },
      embedded: { name: "Embedded & FPGA", items: ["ESP32, STM32", "C/C++, FreeRTOS", "OTA updates", "Verilog, Vivado", "Digital logic"] },
      iot: { name: "IoT & Automation", items: ["Home Assistant", "Proxmox", "MQTT", "Home automation", "Servers & virtualization"] },
      av: { name: "AV & Hardware Engineering", items: ["AV equipment design", "KiCad, PCB", "Prototyping", "Schematics", "System integration"] }
    },
    projects: {
      title: "Projects",
      filter: { all: "All", web: "Web", embedded: "Embedded", fpga: "FPGA", iot: "IoT", av: "AV / HW" },
      view: "View",
      source: "Source"
    },
    contact: {
      title: "Contact",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email"
    },
    footer: {
      copyright: "© 2026 Portfolio. All rights reserved.",
      lang: "Language",
      theme: "Theme"
    }
  },
  projects: [
    {
      id: "drum-machine",
      category: "web",
      title: { ru: "Drum Machine", en: "Drum Machine" },
      demo: "./projects/project-1-drum-machine/index.html",
      source: "./projects/project-1-drum-machine/index.html",
      desc: {
        ru: "Интерактивная драм-машина с девятью звуковыми клавишами, поддержкой клавиатуры и визуальным дисплеем. Проект freeCodeCamp.",
        en: "Interactive drum machine with nine sound pads, keyboard support and a visual display. freeCodeCamp project."
      },
      stack: ["HTML5", "CSS3", "JS", "Audio API"],
    },
    {
      id: "currency-converter",
      category: "web",
      title: { ru: "Конвертер валют", en: "Currency Converter" },
      demo: "./projects/project-2-currency-converter/index.html",
      source: "./projects/project-2-currency-converter/index.html",
      desc: {
        ru: "Конвертер валют на React с фиксированными курсами, выбором валют и суммы, мгновенный расчёт через useMemo.",
        en: "React currency converter with fixed rates, currency/amount selection, instant useMemo-calculated conversion."
      },
      stack: ["React 18", "JS", "Babel"],
    },
    {
      id: "todo-app",
      category: "web",
      title: { ru: "Todo App", en: "Todo App" },
      demo: "./projects/project-3-todo-app/index.html",
      source: "./projects/project-3-todo-app/index.html",
      desc: {
        ru: "Список задач с названием, датой и описанием, хранением в localStorage, редактированием, удалением и диалогом подтверждения.",
        en: "Task manager with title, date and description, localStorage persistence, edit/delete and confirm-close dialog."
      },
      stack: ["HTML5", "CSS3", "JS", "localStorage"],
    },
    {
      id: "weather-app",
      category: "web",
      title: { ru: "Погодное приложение", en: "Weather App" },
      demo: "./projects/project-4-weather-app/index.html",
      source: "./projects/project-4-weather-app/index.html",
      desc: {
        ru: "Погода по городам через API: температура, влажность, ветер, компас с анимацией стрелки, интерфейс в стиле glassmorphism.",
        en: "Weather by city via API: temperature, humidity, wind, animated compass arrow, glassmorphism UI."
      },
      stack: ["HTML5", "CSS3", "JS", "Fetch API"],
    },
    {
      id: "fcc-authors",
      category: "web",
      title: { ru: "Авторы freeCodeCamp News", en: "freeCodeCamp News Authors" },
      demo: "./projects/project-5-fcc-authors/index.html",
      source: "./projects/project-5-fcc-authors/index.html",
      desc: {
        ru: "Страница авторов с карточками (аватар, биография, ссылка) и ленивой подгрузкой новых авторов по кнопке.",
        en: "Authors page with cards (avatar, bio, link) and lazy \"Load more\" pagination."
      },
      stack: ["HTML5", "CSS3", "JS", "Fetch JSON"],
    },
    {
      id: "cafe-menu",
      category: "web",
      title: { ru: "Меню кафе", en: "Cafe Menu" },
      demo: "./projects/project-6-cafe-menu/index.html",
      source: "./projects/project-6-cafe-menu/index.html",
      desc: {
        ru: "Меню кафе с разделами «Кофе» и «Десерты», ценами, семантичной вёрсткой и фоновым изображением. Чистый HTML/CSS.",
        en: "Cafe menu with Coffee and Desserts sections, pricing, semantic HTML and a background image. Plain HTML/CSS."
      },
      stack: ["HTML5", "CSS3"],
    },
    {
      id: "music-player",
      category: "web",
      title: { ru: "Музыкальный плеер", en: "Music Player" },
      demo: "./projects/project-7-music-player/index.html",
      source: "./projects/project-7-music-player/index.html",
      desc: {
        ru: "Плеер с плейлистом из пяти треков, управлением воспроизведением, обложкой и адаптивом под мобильные.",
        en: "Music player with a five-track playlist, playback controls, cover art and mobile-responsive layout."
      },
      stack: ["HTML5", "CSS3", "JS", "Web Audio API"],
    },
    {
      id: "color-code",
      category: "web",
      title: { ru: "Color Code (Угадай цвета)", en: "Color Code" },
      desc: {
        ru: "Логическая головоломка для Telegram Mini Apps: угадай секретную комбинацию цветов через drag-and-drop, подсказки по совпадениям, перезапуск. RU/EN.",
        en: "Logic puzzle for Telegram Mini Apps: crack the secret color combination via drag-and-drop, match hints, restart. Bilingual RU/EN."
      },
      stack: ["React 19", "Vite", "i18next", "MQTT", "CSS3"],
      demo: "https://game5color.vercel.app",
      source: "#"
    },
    {
      id: "esp32-ota",
      category: "embedded",
      title: { ru: "ESP32 контроллер с OTA", en: "ESP32 Controller with OTA" },
      desc: {
        ru: "Заготовка: контроллер на ESP32 с беспроводным обновлением прошивки (OTA), веб-интерфейсом управления и MQTT.",
        en: "Placeholder: ESP32 controller with OTA firmware updates, web control UI and MQTT."
      },
      stack: ["ESP32", "C++", "OTA", "MQTT", "Web UI"],
      demo: "#",
      source: "#"
    },
    {
      id: "fpga-kicad",
      category: "fpga",
      title: { ru: "Проект на FPGA и KiCad", en: "FPGA & KiCad Project" },
      desc: {
        ru: "Заготовка: цифровое устройство на FPGA (Verilog/Vivado) с платой, спроектированной в KiCad.",
        en: "Placeholder: FPGA digital device (Verilog/Vivado) with a KiCad-designed PCB."
      },
      stack: ["Verilog", "Vivado", "FPGA", "KiCad", "PCB"],
      demo: "#",
      source: "#"
    },
    {
      id: "home-assistant",
      category: "iot",
      title: { ru: "Автоматизация Home Assistant", en: "Home Assistant Automation" },
      desc: {
        ru: "Заготовка: умный дом на Home Assistant и Proxmox, автоматизация сценариев, интеграция датчиков и устройств.",
        en: "Placeholder: smart home on Home Assistant and Proxmox, scenario automation, sensor and device integration."
      },
      stack: ["Home Assistant", "Proxmox", "MQTT", "Automation"],
      demo: "#",
      source: "#"
    },
    {
      id: "av-hardware",
      category: "av",
      title: { ru: "Аудио/видео оборудование", en: "AV Equipment Design" },
      desc: {
        ru: "Заготовка: проектирование аудио/видео оборудования, схема и печатная плата в KiCad, прототипирование.",
        en: "Placeholder: audio/video equipment design, schematics and PCB in KiCad, prototyping."
      },
      stack: ["AV design", "KiCad", "PCB", "Schematics", "Prototyping"],
      demo: "#",
      source: "#"
    }
  ]
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}

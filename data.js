const PORTFOLIO_DATA = {
  ru: {
    nav: { about: "О себе", skills: "Навыки", projects: "Проекты", contact: "Контакты" },
    hero: {
      title: "Fullstack Developer | IoT & Systems Engineer",
      subtitle: "Создаю надежные веб-приложения, встраиваемые системы и автоматизацию. 15+ лет опыта. Открыт к удалённой работе в любом часовом поясе.",
      ctaDownload: "Скачать CV",
      ctaContact: "Связаться",
      ctaLinkedIn: "LinkedIn",
      ctaUpwork: "Upwork",
      badge: "Open to remote work — any timezone"
    },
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
    experience: {
      title: "Опыт работы",
      items: [
        {
          role: "Engineer",
          company: "Dynamic Engineering",
          location: "Израиль",
          period: "2020 — 2025",
          highlights: [
            "Проектирование и разработка систем управления АВ-оборудованием",
            "Оптимизация процессов сборки и тестирования на 30%",
            "Руководство командой из 3 инженеров",
            "Внедрение CI/CD для встраиваемых систем"
          ]
        },
        {
          role: "Installation Engineer",
          company: "Fox Audio",
          location: "Москва",
          period: "2008 — 2020",
          highlights: [
            "Монтаж и наладка профессиональных аудио/видео систем",
            "Проектирование схем соединений и интеграция оборудования",
            "Работа с крупными коммерческими объектами",
            "Техническая поддержка и обучение клиентов"
          ]
        },
        {
          role: "Support Engineer",
          company: "Philips",
          location: "Москва",
          period: "2006 — 2007",
          highlights: [
            "Техническая поддержка медицинского оборудования",
            "Диагностика и ремонт систем визуализации",
            "Работа с документацией и сервисными бюллетенями"
          ]
        },
        {
          role: "Lab Technician",
          company: "RUDN University",
          location: "Москва",
          period: "2005 — 2007",
          highlights: [
            "Подготовка и проведение лабораторных работ",
            "Обслуживание измерительного оборудования",
            "Помощь в научных исследованиях кафедры"
          ]
        }
      ]
    },
    achievements: {
      title: "Достижения",
      items: [
        { value: "15+", label: "Лет опыта в инженерии" },
        { value: "30%", label: "Оптимизация процессов" },
        { value: "3", label: "Инженера в команде" },
        { value: "MSc", label: "Radiophysics & Electronics" },
        { value: "5", label: "Топ проектов на GitHub" },
        { value: "2", label: "Языка (RU/EN)" }
      ]
    },
    remote: {
      title: "Удалённая работа",
      timezone: "Часовой пояс: UTC+4 (Тбилиси), готов к любым",
      tools: "Инструменты: Zoom, Slack, GitHub, Jira, Notion, Google Workspace",
      languages: "Языки: Русский (родной), English (B2+)",
      availability: "Готовность: полная занятость / контракт / фриланс / Upwork"
    },
    skills: {
      title: "Технологический стек",
      categories: [
        {
          name: "Frontend",
          icon: "🌐",
          items: ["HTML5", "CSS3", "Vanilla JS (ES6+)", "React 18/19", "Vite", "TypeScript", "Tailwind CSS", "i18next", "Web Audio API", "Canvas API"]
        },
        {
          name: "Backend",
          icon: "⚙️",
          items: ["Node.js", "Express", "FastAPI", "Python", "SQL (PostgreSQL, SQLite)", "REST API", "GraphQL", "JWT Auth", "WebSockets", "MQTT"]
        },
        {
          name: "Embedded",
          icon: "🔧",
          items: ["ESP32", "STM32", "C/C++", "FreeRTOS", "OTA Updates", "Arduino Framework", "PlatformIO", "MQTT", "Modbus", "GPIO/I2C/SPI"]
        },
        {
          name: "FPGA & Hardware",
          icon: "🔌",
          items: ["Verilog", "Vivado", "KiCad", "PCB Design", "Schematics", "Digital Logic", "Simulation", "Prototyping", "BOM Management", "Altium Basics"]
        },
        {
          name: "DevOps & Cloud",
          icon: "☁️",
          items: ["Docker", "Proxmox", "Linux Admin", "Git/GitHub Actions", "CI/CD", "Nginx", "Vercel", "AWS Basics", "Home Assistant", "MQTT Broker"]
        },
        {
          name: "AV & Automation",
          icon: "🎛️",
          items: ["AV System Design", "Crestron/AMX Basics", "DSP Programming", "Control Systems", "Home Assistant", "KNX Basics", "RS-232/485", "IR/RF Control", "Project Documentation", "Commissioning"]
        }
      ]
    },
    projects: {
      title: "Проекты",
      filter: { all: "Все", web: "Web", embedded: "Embedded", fpga: "FPGA", iot: "IoT", av: "AV / HW" },
      view: "Демо",
      source: "Код"
    },
    contact: {
      title: "Контакты",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      telegram: "Telegram",
      location: "Тбилиси, Грузия (UTC+4)",
      cta: "Открыт к предложениям — пишите на email или в LinkedIn"
    },
    footer: {
      copyright: "© 2026 Портфолио. Все права защищены.",
      lang: "Язык",
      theme: "Тема"
    }
  },
  en: {
    nav: { about: "About", skills: "Skills", projects: "Projects", contact: "Contact" },
    hero: {
      title: "Fullstack Developer | IoT & Systems Engineer",
      subtitle: "Building reliable web apps, embedded systems and automation. 15+ years experience. Open to remote work in any timezone.",
      ctaDownload: "Download CV",
      ctaContact: "Get in Touch",
      ctaLinkedIn: "LinkedIn",
      ctaUpwork: "Upwork",
      badge: "Open to remote work — any timezone"
    },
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
    experience: {
      title: "Experience",
      items: [
        {
          role: "Engineer",
          company: "Dynamic Engineering",
          location: "Israel",
          period: "2020 — 2025",
          highlights: [
            "Designed and developed AV equipment control systems",
            "Optimized assembly and testing processes by 30%",
            "Led a team of 3 engineers",
            "Implemented CI/CD for embedded systems"
          ]
        },
        {
          role: "Installation Engineer",
          company: "Fox Audio",
          location: "Moscow",
          period: "2008 — 2020",
          highlights: [
            "Installation and commissioning of professional AV systems",
            "Designed connection schematics and equipment integration",
            "Worked on large commercial projects",
            "Technical support and client training"
          ]
        },
        {
          role: "Support Engineer",
          company: "Philips",
          location: "Moscow",
          period: "2006 — 2007",
          highlights: [
            "Technical support for medical imaging equipment",
            "Diagnostics and repair of visualization systems",
            "Worked with documentation and service bulletins"
          ]
        },
        {
          role: "Lab Technician",
          company: "RUDN University",
          location: "Moscow",
          period: "2005 — 2007",
          highlights: [
            "Prepared and conducted laboratory sessions",
            "Maintained measurement equipment",
            "Assisted in department research activities"
          ]
        }
      ]
    },
    achievements: {
      title: "Achievements",
      items: [
        { value: "15+", label: "Years engineering experience" },
        { value: "30%", label: "Process optimization" },
        { value: "3", label: "Engineers led" },
        { value: "MSc", label: "Radiophysics & Electronics" },
        { value: "5", label: "Top GitHub projects" },
        { value: "2", label: "Languages (RU/EN)" }
      ]
    },
    remote: {
      title: "Remote Work",
      timezone: "Timezone: UTC+4 (Tbilisi), flexible for any",
      tools: "Tools: Zoom, Slack, GitHub, Jira, Notion, Google Workspace",
      languages: "Languages: Russian (native), English (B2+)",
      availability: "Availability: full-time / contract / freelance / Upwork"
    },
    skills: {
      title: "Tech Stack",
      categories: [
        {
          name: "Frontend",
          icon: "🌐",
          items: ["HTML5", "CSS3", "Vanilla JS (ES6+)", "React 18/19", "Vite", "TypeScript", "Tailwind CSS", "i18next", "Web Audio API", "Canvas API"]
        },
        {
          name: "Backend",
          icon: "⚙️",
          items: ["Node.js", "Express", "FastAPI", "Python", "SQL (PostgreSQL, SQLite)", "REST API", "GraphQL", "JWT Auth", "WebSockets", "MQTT"]
        },
        {
          name: "Embedded",
          icon: "🔧",
          items: ["ESP32", "STM32", "C/C++", "FreeRTOS", "OTA Updates", "Arduino Framework", "PlatformIO", "MQTT", "Modbus", "GPIO/I2C/SPI"]
        },
        {
          name: "FPGA & Hardware",
          icon: "🔌",
          items: ["Verilog", "Vivado", "KiCad", "PCB Design", "Schematics", "Digital Logic", "Simulation", "Prototyping", "BOM Management", "Altium Basics"]
        },
        {
          name: "DevOps & Cloud",
          icon: "☁️",
          items: ["Docker", "Proxmox", "Linux Admin", "Git/GitHub Actions", "CI/CD", "Nginx", "Vercel", "AWS Basics", "Home Assistant", "MQTT Broker"]
        },
        {
          name: "AV & Automation",
          icon: "🎛️",
          items: ["AV System Design", "Crestron/AMX Basics", "DSP Programming", "Control Systems", "Home Assistant", "KNX Basics", "RS-232/485", "IR/RF Control", "Project Documentation", "Commissioning"]
        }
      ]
    },
    projects: {
      title: "Projects",
      filter: { all: "All", web: "Web", embedded: "Embedded", fpga: "FPGA", iot: "IoT", av: "AV / HW" },
      view: "Demo",
      source: "Source"
    },
    contact: {
      title: "Contact",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      telegram: "Telegram",
      location: "Tbilisi, Georgia (UTC+4)",
      cta: "Open to opportunities — reach out via email or LinkedIn"
    },
    footer: {
      copyright: "© 2026 Portfolio. All rights reserved.",
      lang: "Language",
      theme: "Theme"
    }
  },
  projects: [
    {
      id: "tv-lift-controller",
      category: "embedded",
      title: { ru: "TV-Lift-Controller", en: "TV-Lift-Controller" },
      demo: "https://github.com/vyrubaev/TV-Lift-Controller",
      source: "https://github.com/vyrubaev/TV-Lift-Controller",
      desc: {
        ru: "Контроллер TV-лифта на ESP32: FastAPI бэкенд, Flutter/React фронтенд, OTA обновления, MQTT интеграция с Home Assistant.",
        en: "ESP32-based TV lift controller: FastAPI backend, Flutter/React frontend, OTA updates, MQTT integration with Home Assistant."
      },
      stack: ["ESP32", "FastAPI", "Flutter", "React", "MQTT", "OTA"],
      screenshot: "screenshots/project-1.png"
    },
    {
      id: "myservermonitor",
      category: "web",
      title: { ru: "MyServerMonitor", en: "MyServerMonitor" },
      demo: "https://github.com/vyrubaev/MyServerMonitor",
      source: "https://github.com/vyrubaev/MyServerMonitor",
      desc: {
        ru: "iOS-приложение для мониторинга серверов: Swift/SwiftUI, проверка доступности, метрики CPU/RAM/диска, push-уведомления.",
        en: "iOS server monitoring app: Swift/SwiftUI, uptime checks, CPU/RAM/disk metrics, push notifications."
      },
      stack: ["Swift", "SwiftUI", "iOS", "Push Notifications", "REST API"],
      screenshot: "screenshots/project-2.png"
    },
    {
      id: "game5color",
      category: "web",
      title: { ru: "game5color (Telegram Mini App)", en: "game5color (Telegram Mini App)" },
      demo: "https://game5color.vercel.app",
      source: "https://github.com/vyrubaev/game5color",
      desc: {
        ru: "Логическая головоломка для Telegram Mini Apps: угадай секретную комбинацию цветов через drag-and-drop, подсказки по совпадениям, RU/EN.",
        en: "Logic puzzle for Telegram Mini Apps: crack the secret color combination via drag-and-drop, match hints, bilingual RU/EN."
      },
      stack: ["React 19", "Vite", "i18next", "MQTT", "CSS3", "Telegram Web App"],
      screenshot: "screenshots/project-color-code.png"
    },
    {
      id: "iot-hub",
      category: "iot",
      title: { ru: "iot-hub", en: "iot-hub" },
      demo: "https://github.com/vyrubaev/iot-hub",
      source: "https://github.com/vyrubaev/iot-hub",
      desc: {
        ru: "IoT-хаб на JavaScript: агрегация данных с датчиков, MQTT брокер, веб-дашборд, интеграция с Home Assistant и Proxmox.",
        en: "JavaScript IoT hub: sensor data aggregation, MQTT broker, web dashboard, Home Assistant and Proxmox integration."
      },
      stack: ["JavaScript", "Node.js", "MQTT", "Home Assistant", "Proxmox", "Web Dashboard"],
      screenshot: "screenshots/project-3.png"
    },
    {
      id: "my-portfolio",
      category: "web",
      title: { ru: "my-portfolio", en: "my-portfolio" },
      demo: "https://vyrubaev.github.io/my-portfolio/",
      source: "https://github.com/vyrubaev/my-portfolio",
      desc: {
        ru: "Этот портфолио: чистый HTML/CSS/Vanilla JS, двуязычный (RU/EN), тёмная/светлая тема, адаптивный дизайн, GitHub Pages.",
        en: "This portfolio: pure HTML/CSS/Vanilla JS, bilingual (RU/EN), dark/light theme, responsive design, GitHub Pages."
      },
      stack: ["HTML5", "CSS3", "Vanilla JS", "GitHub Pages", "localStorage"],
      screenshot: "screenshots/project-4.png"
    },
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
      screenshot: "screenshots/project-1.png"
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
      screenshot: "screenshots/project-2.png"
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
      screenshot: "screenshots/project-3.png"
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
      screenshot: "screenshots/project-4.png"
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
      screenshot: "screenshots/project-5.png"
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
      screenshot: "screenshots/project-6.png"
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
      screenshot: "screenshots/project-7.png"
    }
  ]
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
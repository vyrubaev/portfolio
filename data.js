const PORTFOLIO_DATA = {
  ru: {
    nav: { about: "О себе", skills: "Навыки", projects: "Проекты", contact: "Контакты" },
    hero: {
      title: "Fullstack Developer | IoT & Systems Engineer",
      subtitle: "Создаю надежные веб-приложения, встраиваемые системы и автоматизацию. 15+ лет опыта. Открыт к удалённой работе в любом часовом поясе.",
      ctaDownload: "Скачать CV",
      ctaContact: "Связаться",
      ctaLinkedIn: "LinkedIn",
      ctaUpwork: "Upwork"
    },
    about: {
      title: "О себе",
      lead: "Инженер на стыке электроники, встраиваемых систем, автоматизации и веб-разработки. Собираю устройства, пишу интерфейсы и автоматизирую процессы.",
      meta: "MSc Radiophysics & Electronics · 15+ лет опыта · UTC+4 · RU/EN · remote",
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
      filter: { all: "Все", web: "Web", embedded: "Embedded", fpga: "FPGA" },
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
      ctaUpwork: "Upwork"
    },
    about: {
      title: "About me",
      lead: "Engineer at the intersection of electronics, embedded systems, automation and web development. I build devices, write interfaces and automate processes.",
      meta: "MSc Radiophysics & Electronics · 15+ years experience · UTC+4 · RU/EN · remote",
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
      filter: { all: "All", web: "Web", embedded: "Embedded", fpga: "FPGA" },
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
      screenshot: "screenshots/controller_Tv_Lift.png"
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
      id: "m2-fpga-board",
      category: "fpga",
      title: { ru: "m2 FPGA Board", en: "m2 FPGA Board" },
      demo: "#",
      source: "#",
      desc: {
        ru: "FPGA-плата m2: цифровая логика на Verilog, сборка в Vivado, прототипирование.",
        en: "m2 FPGA board: digital logic in Verilog, Vivado build, prototyping."
      },
      stack: ["Verilog", "Vivado", "FPGA", "Digital Logic"],
      screenshot: "screenshots/controller_Tv_Lift.png"
    }
  ]
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}

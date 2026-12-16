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
          role: "Ведущий инженер-электронщик и разработчик IoT-систем (Team Lead)",
          company: "Dynamic Engineering by Pasha",
          location: "Израиль / Удалённо",
          period: "Сентябрь 2020 — Август 2025",
          highlights: [
            "Встраиваемое ПО (C/C++, ESP32): спроектировал и написал с нуля прошивку для контроллеров моторизованных приводов (конечные автоматы, обработка прерываний и концевых датчиков, защита от сбоев).",
            "Удалённое управление и OTA: реализовал безопасное обновление прошивок по воздуху (OTA), телеметрию и управление через Wi-Fi, REST API и WebSockets.",
            "Веб-интерфейсы диагностики: разработал встроенный адаптивный интерфейс (JavaScript, HTML/CSS) с разделением ролей доступа (режим пользователя и сервисный режим пусконаладки).",
            "Координация и процессы: вёл кодовую базу в Git, проводил стендовые испытания, стандартизировал пусконаладку и руководил инженерной командой на проектах."
          ]
        },
        {
          role: "Сетевой и системный инженер / Инженер системной интеграции",
          company: "ООО «Фокс Аудио»",
          location: "Москва",
          period: "Декабрь 2007 — Июль 2020",
          highlights: [
            "Сетевая инфраструктура (MikroTik): проектирование и администрирование локальных сетей, маршрутизация, сегментация трафика (VLAN), настройка фаерволов и защищённых VPN-туннелей для удалённого доступа и мониторинга.",
            "Интеграция и автоматизация: пусконаладка контроллеров (Crestron, Control4, Extron) и сопряжение оборудования по протоколам IP, RS-232, RS-485, DALI и Modbus.",
            "Траблшутинг (L2/L3): удалённая и выездная диагностика сложных сбоев на стыке оборудования, сети и ПО."
          ]
        },
        {
          role: "Инженер технической поддержки (2-я линия / L2)",
          company: "Philips Electronics",
          location: "Москва",
          period: "Июнь 2006 — Декабрь 2007",
          highlights: [
            "Удалённая диагностика аппаратных и программных неисправностей электроники и АВ-комплексов по принципиальным схемам и сервисной документации, ведение базы знаний."
          ]
        },
        {
          role: "Лаборант / Инженер научной лаборатории",
          company: "РУДН (Кафедра радиофизики и электроники)",
          location: "Москва",
          period: "2005 — 2007",
          highlights: [
            "Работа со сложным измерительным и научным оборудованием (осциллографы, генераторы сигналов, спектроанализаторы), проведение лабораторных испытаний и техническое сопровождение исследований кафедры."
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
    },
    education: {
      title: "Образование",
      university: "Российский университет дружбы народов (РУДН)",
      faculty: "Факультет физико-математических и естественных наук",
      specialty: "Радиофизика и электроники",
      graduation: "2007"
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
          role: "Lead Electronics & IoT Systems Engineer (Team Lead)",
          company: "Dynamic Engineering by Pasha",
          location: "Israel / Remote",
          period: "September 2020 — August 2025",
          highlights: [
            "Embedded Firmware (C/C++, ESP32): Architected and developed firmware from scratch for motorized actuator controllers, implementing state machines, interrupt handling, limit-switch logic, and fail-safe protection.",
            "Remote Telemetry & OTA: Built secure Over-The-Air (OTA) firmware update pipelines, Wi-Fi connectivity, REST APIs, and WebSockets for remote control and diagnostics.",
            "Diagnostic Web UI: Developed embedded responsive web interfaces (JavaScript, HTML/CSS) with role-based access control (end-user mode vs. field commissioning mode).",
            "Leadership & Testing: Managed Git repositories, conducted bench testing, standardized commissioning workflows, and led an engineering project team."
          ]
        },
        {
          role: "Network & Systems Integration Engineer",
          company: "Fox Audio",
          location: "Moscow",
          period: "December 2007 — July 2020",
          highlights: [
            "Network Infrastructure (MikroTik): Designed and maintained enterprise networks, configuring routing, VLAN segmentation, firewall rules, and secure VPN tunnels for remote access and monitoring.",
            "System Integration: Commissioned control systems (Crestron, Control4, Extron) and integrated multi-vendor hardware over IP, RS-232, RS-485, DALI, and Modbus protocols.",
            "L2/L3 Troubleshooting: Diagnosed and resolved complex cross-layer incidents across hardware, network infrastructure, and software."
          ]
        },
        {
          role: "Tier-2 Technical Support Engineer (L2)",
          company: "Philips Electronics",
          location: "Moscow",
          period: "June 2006 — December 2007",
          highlights: [
            "Performed remote hardware/software troubleshooting using schematics and service documentation, and maintained technical knowledge bases."
          ]
        },
        {
          role: "Research Laboratory Assistant",
          company: "RUDN University (Dept. of Radiophysics & Electronics)",
          location: "Moscow",
          period: "2005 — 2007",
          highlights: [
            "Operated precision scientific and measurement instrumentation (oscilloscopes, signal generators, spectrum analyzers) and supported experimental research at the department."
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
    },
    education: {
      title: "Education",
      university: "Russian University of Friendship of Peoples (RUDN)",
      faculty: "Faculty of Physical-Mathematical and Natural Sciences",
      specialty: "Radio Physics and Electronics",
      graduation: "2007"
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

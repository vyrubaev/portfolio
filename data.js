const PORTFOLIO_DATA = {
  ru: {
    nav: { about: "О себе", skills: "Навыки", projects: "Проекты", contact: "Контакты" },
    hero: {
      title: "Fullstack Developer | IoT & Systems Engineer",
      subtitle: "Создаю надежные веб-приложения, встраиваемые системы и автоматизацию. 19 лет опыта. Открыт к удалённой работе в любом часовом поясе.",
      ctaDownload: "Скачать CV",
      ctaContact: "Связаться"
    },
    about: {
      title: "О себе",
      lead: "Привет! Я Виктор — инженер с 19-летним опытом в системной интеграции, сетях, электронике и разработке. Прошёл путь от работы с измерительными приборами в радиофизической лаборатории и настройки корпоративных систем до проектирования печатных плат в KiCad, прошивок для микроконтроллеров и автоматизации инфраструктуры.<br><br>Мой главный принцип в любой непонятной ситуации — сначала открыть документацию, даташит или мануал, разобраться, как система устроена изнутри, и решить первопричину задачи, а не ставить временные костыли. Мне интересно понимать технологии целиком: от физического уровня сигналов и логики ПЛИС (Verilog) до контейнеров в Linux, маршрутизации MikroTik и веб-интерфейсов. В ежедневной работе активно использую AI-агентов для ускорения прототипирования и скриптов.<br><br> Работаю удалённо из Тбилиси (UTC+4): дома оборудовано рабочее место с сервером на Proxmox VE, отладочными платами (ESP32, FPGA) и базовым паяльно-измерительным инструментом, а также надёжным интернетом (оптоволокно + резервный 5G).",
      meta: "MSc Radiophysics & Electronics · 19 лет опыта · UTC+4 · RU/EN · remote",
      chip: { web: "Web", embedded: "Embedded", fpga: "FPGA", iot: "IoT", av: "AV", hw: "Hardware" },
      web: "HTML5, CSS3, Vanilla JS, адаптив, доступность.",
      embedded: "ESP32, STM32, C/C++, FreeRTOS, OTA.",
      fpga: "Verilog, GOWIN, цифровая логика.",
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
          items: ["Node.js", "Express", "FastAPI", "Python", "SQL (PostgreSQL, SQLite)", "REST API", "GraphQL", "JWT Auth", "WebSockets"]
        },
        {
          name: "Embedded",
          icon: "🔧",
          items: ["ESP32", "STM32", "C/C++", "FreeRTOS", "OTA Updates", "PlatformIO", "MQTT", "Modbus", "GPIO/I2C/SPI"]
        },
        {
          name: "FPGA & Hardware",
          icon: "🔌",
          items: ["Verilog", "GOWIN", "KiCad", "PCB Design", "Schematics", "Digital Logic", "Simulation", "Prototyping", "BOM Management"]
        },
        {
          name: "DevOps & Cloud",
          icon: "☁️",
          items: ["Docker", "Proxmox", "Linux Admin", "Git/GitHub Actions", "CI/CD", "Nginx", "Vercel"]
        },
        {
          name: "AV & Automation",
          icon: "🎛️",
          items: ["AV System Design", "DSP Programming", "Control Systems", "Home Assistant", "RS-232/485", "IR/RF Control", "Project Documentation", "Commissioning"]
        }
      ]
    },
    projects: {
      title: "Проекты",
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
      copyright: "© 2026 Портфолио. Все права защищены."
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
    nav: { about: "About",experience: "Experience", skills: "Skills", projects: "Projects", contact: "Contact" },
    hero: {
      title: "Fullstack Developer | IoT & Systems Engineer",
      subtitle: "Building reliable web apps, embedded systems and automation. 19 years of expertise. Open to remote work in any timezone.",
      ctaDownload: "Download CV",
      ctaContact: "Get in Touch"
    },
    about: {
      title: "About me",
      lead: "Hi! I\u2019m Victor \u2014 an engineer with 19 years of hands-on experience across systems integration, networking, electronics, and software development. My background spans from working with precision instruments in a radiophysics lab and deploying enterprise systems to designing custom PCBs in KiCad, writing microcontroller firmware, and automating infrastructure.<br><br>My golden rule in any unfamiliar situation is simple: read the manual, datasheet, or documentation first, understand how the system works under the hood, and solve the root cause rather than applying quick patches. I enjoy mastering the full stack of technology\u2014from hardware signals and FPGA logic (Verilog) to Linux containers, MikroTik routing, and web interfaces\u2014while using AI coding agents daily to accelerate prototyping and scripting.<br><br>I work fully remotely from Tbilisi (UTC+4) with a dedicated home setup\u2014including a Proxmox VE server, hardware dev boards (ESP32, FPGA), and essential soldering/testing tools\u2014backed by redundant connectivity (fiber internet + 5G).",
      meta: "MSc Radiophysics & Electronics · 19 years experience · UTC+4 · RU/EN · remote",
      chip: { web: "Web", embedded: "Embedded", fpga: "FPGA", iot: "IoT", av: "AV", hw: "Hardware" },
      web: "HTML5, CSS3, Vanilla JS, responsive, accessibility.",
      embedded: "ESP32, STM32, C/C++, FreeRTOS, OTA.",
      fpga: "Verilog, GOWIN, digital logic.",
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
          items: ["Node.js", "Express", "FastAPI", "Python", "SQL (PostgreSQL, SQLite)", "REST API", "GraphQL", "JWT Auth", "WebSockets"]
        },
        {
          name: "Embedded",
          icon: "🔧",
          items: ["ESP32", "STM32", "C/C++", "FreeRTOS", "OTA Updates", "PlatformIO", "MQTT", "Modbus", "GPIO/I2C/SPI"]
        },
        {
          name: "FPGA & Hardware",
          icon: "🔌",
          items: ["Verilog", "GOWIN", "KiCad", "PCB Design", "Schematics", "Digital Logic", "Simulation", "Prototyping", "BOM Management"]
        },
        {
          name: "DevOps & Cloud",
          icon: "☁️",
          items: ["Docker", "Proxmox", "Linux Admin", "Git/GitHub Actions", "CI/CD", "Nginx", "Vercel"]
        },
        {
          name: "AV & Automation",
          icon: "🎛️",
          items: ["AV System Design", "DSP Programming", "Control Systems", "Home Assistant", "RS-232/485", "IR/RF Control", "Project Documentation", "Commissioning"]
        }
      ]
    },
    projects: {
      title: "Projects",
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
      copyright: "© 2026 Portfolio. All rights reserved."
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
      demo: "",
      source: "https://github.com/vyrubaev/TV-Lift-Controller",
      desc: {
        ru: "<strong>Задача:</strong> Автоматизация TV-лифта с дистанционным управлением и OTA-обновлениями.<br><br><strong>Решение:</strong> Контроллер на ESP32, FastAPI бэкенд, Flutter/React фронтенд, MQTT интеграция с Home Assistant.<br><br><strong>Результат:</strong> Рабочий прототип с удалённым управлением и безопасными обновлениями прошивки по воздуху.",
        en: "<strong>Challenge:</strong> Automate a TV lift with remote control and OTA updates.<br><br><strong>Solution:</strong> ESP32-based controller, FastAPI backend, Flutter/React frontend, MQTT integration with Home Assistant.<br><br><strong>Impact:</strong> Working prototype with remote control and secure over-the-air firmware updates."
      },
      stack: ["ESP32", "FastAPI", "Flutter", "React", "MQTT", "OTA"],
      screenshot: "screenshots/controller_Tv_Lift.png"
    },
    {
      id: "myservermonitor",
      category: "web",
      title: { ru: "MyServerMonitor", en: "MyServerMonitor" },
      demo: "",
      source: "https://github.com/vyrubaev/MyServerMonitor",
      desc: {
        ru: "<strong>Задача:</strong> Мониторинг доступности серверов с метриками и уведомлениями.<br><br><strong>Решение:</strong> iOS-приложение на Swift/SwiftUI с проверкой uptime, метриками CPU/RAM/диска и push-уведомлениями.<br><br><strong>Результат:</strong> Мобильное приложение для отслеживания состояния серверов в реальном времени.",
        en: "<strong>Challenge:</strong> Monitor server availability with metrics and notifications.<br><br><strong>Solution:</strong> iOS app in Swift/SwiftUI with uptime checks, CPU/RAM/disk metrics, and push notifications.<br><br><strong>Impact:</strong> Mobile app for real-time server status tracking."
      },
      stack: ["Swift", "SwiftUI", "iOS", "Push Notifications", "REST API"],
      screenshot: ""
    },
    {
      id: "game5color",
      category: "web",
      title: { ru: "game5color (Telegram Mini App)", en: "game5color (Telegram Mini App)" },
      demo: "https://game5color.vercel.app",
      source: "https://github.com/vyrubaev/game5color",
      desc: {
        ru: "<strong>Задача:</strong> Создать логическую головоломку для Telegram Mini Apps.<br><br><strong>Решение:</strong> Игра на React 19 + Vite с угадыванием комбинации цветов, подсказками по совпадениям, поддержкой RU/EN.<br><br><strong>Результат:</strong> Работающий Telegram Mini App с интерфейсом на двух языках.",
        en: "<strong>Challenge:</strong> Create a logic puzzle for Telegram Mini Apps.<br><br><strong>Solution:</strong> Game built with React 19 + Vite, color-combination guessing, match hints, bilingual RU/EN support.<br><br><strong>Impact:</strong> Working Telegram Mini App with a bilingual interface."
      },
      stack: ["React 19", "Vite", "i18next", "CSS3", "Telegram Web App"],
      screenshot: "screenshots/project-color-code.png"
    },
    {
      id: "m2-fpga-board",
      category: "fpga",
      title: { ru: "M.2 FPGA DevBoard (В разработке)", en: "M.2 FPGA DevBoard (In Progress)" },
      demo: "#",
      source: "#",
      desc: {
        ru: "<strong>Задача:</strong> Разработать FPGA-плату в форм-факторе M.2 с цифровой логикой.<br><br><strong>Решение:</strong> Проектирование в KiCad, цифровая логика на Verilog, сборка в GOWIN, прототипирование.<br><br><strong>Результат:</strong> Платы в разработке, отладка интерфейсов FT2232H и M.2.",
        en: "<strong>Challenge:</strong> Develop an M.2 form-factor FPGA board with digital logic.<br><br><strong>Solution:</strong> PCB design in KiCad, digital logic in Verilog, GOWIN build, prototyping.<br><br><strong>Impact:</strong> Board in development, FT2232H and M.2 interface debugging."
      },
      stack: ["FPGA", "Verilog", "GOWIN", "KiCad", "PCB Design", "FT2232H", "M.2", "SDR"],
      screenshot: "screenshots/M2_slot_Lenovo_FPGA.png"
    }
  ]
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}

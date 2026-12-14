export type SectionId =
  | "about"
  | "work"
  | "skills"
  | "projects"
  | "hackathons"
  | "contact";

export interface WorkExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ConsoleSectionMeta {
  id: SectionId;
  index: string;
  label: string;
  command: string;
  shortDesc: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface ProductScene {
  label: string;
  src: string;
  caption: string;
  techNote: string;
  techPrefix: string;
  alt: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  scenes?: ProductScene[];
}

export interface HackathonEntry {
  id: string;
  name: string;
  project: string;
  organizer: string;
  date: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  screenshots?: ProductScene[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export interface ProfileLink {
  name: string;
  handle: string;
  url: string;
  type: "github" | "linkedin" | "whatsapp" | "email";
}

export interface ConsolePortfolioContent {
  chrome: {
    session: string;
    navHint: string;
    cvButton: string;
    commandPlaceholder: string;
    unknownCommand: string;
    helpOutput: string;
  };
  identity: {
    fullName: string;
    degree: string;
    university: string;
    cycle: string;
    location: string;
    status: string;
    email: string;
    resumeUrl: string;
  };
  sections: ConsoleSectionMeta[];
  about: {
    heading: string;
    paragraphs: string[];
    meta: { label: string; value: string }[];
  };
  work: {
    heading: string;
    subtitle: string;
    items: WorkExperienceEntry[];
  };
  skills: {
    heading: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  projects: {
    heading: string;
    subtitle: string;
    liveLabel: string;
    repoLabel: string;
    items: ProjectEntry[];
  };
  hackathons: {
    heading: string;
    subtitle: string;
    hackathonsLabel: string;
    certsLabel: string;
    placeholderNote: string;
    items: HackathonEntry[];
    certifications: CertificationEntry[];
  };
  contact: {
    heading: string;
    subtitle: string;
    copyEmail: string;
    copiedEmail: string;
    openCv: string;
    profiles: ProfileLink[];
  };
  modal: {
    title: string;
    subtitle: string;
    downloadBtn: string;
    openTabBtn: string;
    closeLabel: string;
  };
}

export const portfolioContent: Record<"es" | "en", ConsolePortfolioContent> = {
  es: {
    chrome: {
      session: "axel@portfolio:~",
      navHint: "↑↓ navegar · 1-6 ir a sección",
      cvButton: "cv.pdf",
      commandPlaceholder: "escribe un comando (help, about, exp, skills, projects, hack, contact, cv)...",
      unknownCommand: "Comando no reconocido. Escribe 'help' para ver las opciones.",
      helpOutput: "Comandos: about | exp | skills | projects | hack | contact | cv | lang | reboot | clear",
    },
    identity: {
      fullName: "Axel Randall Ordoñez Ricaldi",
      degree: "Ingeniería de Software",
      university: "UPC (8.º ciclo)",
      cycle: "Mar 2022 - 2026",
      location: "Lima, Perú",
      status: "Disponible para prácticas y proyectos",
      email: "axlord2004@outlook.com",
      resumeUrl: "/CV_AxelOrd.pdf",
    },
    sections: [
      {
        id: "about",
        index: "01",
        label: "About Me",
        command: "cat about.md",
        shortDesc: "Perfil, enfoque y formación",
      },
      {
        id: "work",
        index: "02",
        label: "Experiencia",
        command: "cat experience.log",
        shortDesc: "Experiencia laboral profesional",
      },
      {
        id: "skills",
        index: "03",
        label: "Conocimientos",
        command: "ls ./skills",
        shortDesc: "Stack backend, web, móvil y cloud",
      },
      {
        id: "projects",
        index: "04",
        label: "Proyectos",
        command: "ls -la ./projects",
        shortDesc: "Proyectos construidos y arquitectura",
      },
      {
        id: "hackathons",
        index: "05",
        label: "Hackatones & Logros",
        command: "cat awards.log",
        shortDesc: "Hackatones y certificaciones",
      },
      {
        id: "contact",
        index: "06",
        label: "Contacto",
        command: "./connect.sh",
        shortDesc: "Correo, redes y CV",
      },
    ],
    about: {
      heading: "Perfil",
      paragraphs: [
        "Estudiante de 8.º ciclo de Ingeniería de Software en la Universidad Peruana de Ciencias Aplicadas (UPC), enfocado en diseñar arquitecturas limpias y software mantenible.",
        "Trabajo en desarrollo Full Stack y móvil: backend con ASP.NET Core y Domain-Driven Design (DDD), interfaces modernas con Vue, React y Next.js, y aplicaciones móviles con Flutter y Kotlin.",
        "Complemento mi perfil con formación en Cloud Computing (Google Cloud y Azure), Ciberseguridad y trabajo en equipo bajo Scrum.",
      ],
      meta: [
        { label: "Carrera", value: "Ingeniería de Software · UPC (2022 - 2026)" },
        { label: "Especialidad", value: "ASP.NET / DDD · Flutter / Kotlin · Full Stack" },
        { label: "Idiomas", value: "Español (Nativo) · Inglés (Avanzado)" },
        { label: "Ubicación", value: "Lima, Perú" },
      ],
    },
    work: {
      heading: "Experiencia Laboral",
      subtitle: "Experiencia en producción automatizando procesos de negocio y desarrollo móvil/web.",
      items: [
        {
          id: "florida-one-insurance",
          role: "Mobile & Full-Stack Developer (Contrato)",
          company: "Florida One Insurance",
          location: "Remoto",
          period: "Ago 2026 - Presente",
          summary:
            "Diseño y construcción de Flone App, plataforma que automatiza el registro digital de pólizas, onboarding de clientes e inspecciones vehiculares, reemplazando flujos manuales.",
          highlights: [
            "APIs REST en Python (FastAPI) con Docker y Nginx, migraciones automatizadas de base de datos con Alembic y validación automática de VIN y odómetro.",
            "Portal administrativo en React y Tailwind CSS que redujo el trabajo manual de onboarding para 50 a 70 clientes por día.",
            "Aplicaciones nativas en SwiftUI (iOS) y Kotlin (Android) para capturar fotos y documentos y enviarlos directo a la API.",
          ],
          stack: [
            "Python",
            "FastAPI",
            "Alembic",
            "Docker",
            "Nginx",
            "React",
            "Tailwind CSS",
            "SwiftUI",
            "Kotlin",
          ],
        },
      ],
    },
    skills: {
      heading: "Stack Técnico",
      subtitle: "Tecnologías que uso en proyectos reales de backend, web, móvil e infraestructura.",
      groups: [
        {
          id: "languages",
          label: "Lenguajes",
          items: ["C#", "TypeScript", "JavaScript", "Dart", "Kotlin", "Python", "Java", "C++"],
        },
        {
          id: "backend",
          label: "Backend & Arquitectura",
          items: ["ASP.NET Core", "Domain-Driven Design", "FastAPI", "Spring Boot", "Node.js", "Microservicios"],
        },
        {
          id: "frontend",
          label: "Frontend",
          items: ["Vue 3", "React", "Next.js", "Angular", "Tailwind CSS", "HTML5 / CSS3", "i18n"],
        },
        {
          id: "mobile",
          label: "Mobile",
          items: ["Flutter", "Android (Kotlin)"],
        },
        {
          id: "databases",
          label: "Bases de Datos",
          items: ["MySQL", "SQL Server", "MongoDB"],
        },
        {
          id: "cloud",
          label: "Cloud & Herramientas",
          items: ["Google Cloud", "Azure", "Git / GitHub", "Cloudinary", "Linux", "Vercel", "Scrum"],
        },
      ],
    },
    projects: {
      heading: "Proyectos",
      subtitle: "Sistemas desarrollados aplicando arquitectura limpia y entregas continuas.",
      liveLabel: "Ver demo",
      repoLabel: "GitHub",
      items: [
        {
          id: "iobuild",
          title: "IoBuild",
          role: "Full Stack · IoT & IA · PropTech",
          period: "2024 - 2026",
          summary:
            "Plataforma PropTech que combina telemetría IoT en tiempo real (caudalímetros, pinzas CT y gateway) con detección estadística de anomalías y un asistente de IA (Gemini) para gestionar condominios y transparentar consumos comunes.",
          stack: [
            "ASP.NET Core",
            "DDD",
            "IoT Telemetry",
            "Gemini AI",
            "Flutter",
            "Kotlin",
            "MySQL",
          ],
          highlights: [
            "Backend en ASP.NET Core bajo Domain-Driven Design (DDD) integrando dispositivos IoT (gateway GW-01, caudalímetros y pinzas eléctricas CT con muestreo cada 1 min).",
            "Motor híbrido de IA y reglas: aprendizaje estadístico de línea base nocturna (01:00 a 04:00) para detectar fugas/sobrecargas + asistente Gemini AI que explica sobrecostos y recomienda mantenimiento.",
            "Experiencia dual (Admin/Constructor y Propietario) con proyecciones de cierre mensual, alertas críticas y transparencia de prorrateo de consumo común.",
          ],
          githubUrl: "https://github.com/Emergentes-CcTech/app-web/tree/develop",
          scenes: [
            {
              label: "01 Admin · IoT",
              src: "/projects/iobuild-admin-iot.png",
              caption: "Panel Admin · Telemetría IoT en vivo (5/5 dispositivos en línea)",
              techPrefix: "> iot:",
              techNote:
                "Monitoreo en tiempo real del gateway GW-01, caudalímetros de agua (AGUA-01/02) y pinzas eléctricas CT (ENERGIA-01/02) con proyección mensual.",
              alt: "Panel de administrador de IoBuild mostrando dispositivos IoT y telemetría en vivo",
            },
            {
              label: "02 Admin · IA",
              src: "/projects/iobuild-admin-ai.png",
              caption: "Detección estadística nocturna + Asistente Gemini AI y Alertas",
              techPrefix: "> ia:",
              techNote:
                "Arquitectura híbrida: reglas estadísticas aprenden la línea base nocturna (01:00-04:00) para detectar fugas y Gemini AI explica sobrecostos y acciones de mantenimiento.",
              alt: "Detección estadística de anomalías y asistente Gemini AI en IoBuild",
            },
            {
              label: "03 Owner · IoT",
              src: "/projects/iobuild-owner-iot.png",
              caption: "Portal Propietario · Mi consumo y proyección de cierre",
              techPrefix: "> iot:",
              techNote:
                "Transparencia directa para residentes: áreas comunes monitoreadas con medidor IoT, comparativa Agua/Energía y proyección al cierre del mes.",
              alt: "Portal de propietario de IoBuild mostrando consumo común y proyecciones IoT",
            },
            {
              label: "04 Owner · IA",
              src: "/projects/iobuild-owner-ai.png",
              caption: "Portal Propietario · Consultas en lenguaje natural con Gemini AI",
              techPrefix: "> ia:",
              techNote:
                "El propietario consulta sobre fugas o variaciones de su cuota y Gemini AI responde usando lecturas reales del medidor maestro y alertas del edificio.",
              alt: "Asistente Gemini AI para propietarios respondiendo sobre fugas en IoBuild",
            },
          ],
        },
        {
          id: "reliable",
          title: "Reliable One Insurance",
          role: "Frontend Independiente · Landing Corporativa",
          period: "2025 - 2026",
          summary:
            "Diseño y desarrollo independiente de la web corporativa con soporte bilingüe instantáneo.",
          stack: ["HTML5", "CSS3", "JavaScript", "i18n", "GitHub Pages"],
          highlights: [
            "Sistema de internacionalización (i18n) en JavaScript puro sin recargar la página.",
            "Diseño responsivo optimizado y entrega continua en GitHub Pages.",
          ],
          githubUrl: "https://github.com/nOOmzzzz",
        },
        {
          id: "ojociudadano",
          title: "OjoCiudadano",
          role: "Frontend · Plataforma Cívica Open Data",
          period: "2024",
          summary:
            "Plataforma colaborativa para acercar a ciudadanos peruanos el estado y presupuesto de obras públicas.",
          stack: ["HTML5", "CSS3", "JavaScript", "Open Data"],
          highlights: [
            "Presentación clara de avances, estados y presupuestos de obras comunitarias.",
            "Navegación accesible enfocada en cualquier perfil de ciudadano.",
          ],
          githubUrl: "https://github.com/nOOmzzzz",
        },
      ],
    },
    hackathons: {
      heading: "Hackatones & Certificaciones",
      subtitle: "Participación en retos de IA e ingeniería y credenciales oficiales.",
      hackathonsLabel: "Hackatones",
      certsLabel: "Certificaciones",
      placeholderNote: "",
      items: [
        {
          id: "hackathon-ia-pucp-2026",
          name: "Hackatón IA PUCP 2026",
          project: "Climanchu (Cordillera Blanca 3 km)",
          organizer: "Pontificia Universidad Católica del Perú (PUCP)",
          date: "2026",
          role: "Entrenamiento del Modelo de ML · Downscaling 27 km -> 3 km",
          summary:
            "Plataforma de pronóstico climático de alta resolución (3 km) para Defensa Civil en la Cordillera Blanca (Áncash). Mi rol principal fue diseñar, entrenar y validar el modelo de IA que convierte el pronóstico global GFS (27 km) en 2,450 celdas de 3 km para priorizar ayuda humanitaria.",
          highlights: [
            "Entrenamiento del motor de downscaling (17x13 -> 70x35) prediciendo temperatura (T), humedad (RH) y viento (U, V) usando GFS + relieve real (DEM).",
            "Física andina integrada (residual sobre GFS e incidencia solar en laderas), especialista para el corte de 00 UTC y ensamble de ConvNeXt, Spectral 2D y Kernel Ridge.",
            "Validación temporal estricta sin fuga de datos: mejora en Kaggle de 0.40 (baseline) a 0.515, con RMSE real de ±0.8 °C y ±5.4 km/h e inferencia en 18 s.",
          ],
          stack: [
            "PyTorch",
            "ConvNeXt",
            "Spectral 2D",
            "Kernel Ridge",
            "GFS / DEM",
            "Python",
            "Kaggle",
          ],
          screenshots: [
            {
              label: "01 Mapa 3D",
              src: "/hackathons/climanchu-map-3d.png",
              caption: "Vista principal · comparativa Global 27 km vs 3 km",
              techPrefix: "> ml:",
              techNote:
                "Cada cubito representa 1 celda de la grilla (70x35 = 2,450 píxeles de 3 km) inferida por el ensamble sobre el relieve real (DEM).",
              alt: "Vista principal de Climanchu con alertas de 24 horas y mapa 3D",
            },
            {
              label: "02 Ficha 3 km",
              src: "/hackathons/climanchu-ficha.png",
              caption: "Mapa 3D interactivo + ficha de predicción (Chavín de Huántar)",
              techPrefix: "> ml:",
              techNote:
                "Reporta los márgenes reales de nuestra validación (±0.8 °C y ±5.4 km/h) y contrasta GFS 27 km frente a la predicción de 3 km.",
              alt: "Climanchu mapa 3D interactivo y ficha de Chavín de Huántar",
            },
            {
              label: "03 Ruta de ayuda",
              src: "/hackathons/climanchu-ruta.png",
              caption: "Priorización de despacho humanitario (ROJO / ÁMBAR / VERDE)",
              techPrefix: "> ml:",
              techNote:
                "El orden de atención y cálculo de frazadas se dispara directamente desde los mínimos de temperatura y viento predichos por el modelo.",
              alt: "Ruta de ayuda priorizada por severidad en Climanchu",
            },
          ],
        },
      ],
      certifications: [
        {
          id: "cert-1",
          title: "Fundamentos de Ciberseguridad",
          issuer: "Seguridad Cero",
          date: "Ene 2025",
        },
        {
          id: "cert-5",
          title: "Scrum Master: Scaling Agile & Team-of-Teams",
          issuer: "LearnQuest (Coursera)",
          date: "Nov 2024",
        },
        {
          id: "cert-4",
          title: "Introducción al Desarrollo Web",
          issuer: "Universidad de los Andes (Coursera)",
          date: "Nov 2024",
        },
        {
          id: "cert-3",
          title: "Scrum Fundamentals Certified",
          issuer: "SCRUMstudy",
          date: "May 2024",
        },
        {
          id: "cert-2",
          title: "Introduction to MongoDB",
          issuer: "MongoDB, Inc.",
          date: "Abr 2024",
        },
        {
          id: "cert-6",
          title: "Google Cloud Computing Foundations (4 Cursos)",
          issuer: "Google Cloud Academy & UPC",
          date: "Abr 2023",
        },
      ],
    },
    contact: {
      heading: "Contacto & Perfiles",
      subtitle: "Canales directos para prácticas profesionales, proyectos freelance o colaboraciones.",
      copyEmail: "Copiar correo",
      copiedEmail: "Copiado",
      openCv: "Ver CV en PDF",
      profiles: [
        {
          name: "GitHub",
          handle: "@nOOmzzzz",
          url: "https://github.com/nOOmzzzz",
          type: "github",
        },
        {
          name: "LinkedIn",
          handle: "in/axel-randall-ordoñez-ricaldi",
          url: "https://www.linkedin.com/in/axel-randall-ordo%C3%B1ez-ricaldi-228669279/",
          type: "linkedin",
        },
        {
          name: "WhatsApp",
          handle: "+51 956 199 835",
          url: "https://wa.me/51956199835",
          type: "whatsapp",
        },
        {
          name: "Correo",
          handle: "axlord2004@outlook.com",
          url: "mailto:axlord2004@outlook.com",
          type: "email",
        },
      ],
    },
    modal: {
      title: "Currículum Vitae · Axel Randall Ordoñez Ricaldi",
      subtitle: "Documento PDF · Ingeniería de Software (UPC)",
      downloadBtn: "Descargar PDF",
      openTabBtn: "Abrir aparte",
      closeLabel: "Cerrar",
    },
  },
  en: {
    chrome: {
      session: "axel@portfolio:~",
      navHint: "↑↓ navigate · 1-6 jump to section",
      cvButton: "cv.pdf",
      commandPlaceholder: "type a command (help, about, exp, skills, projects, hack, contact, cv)...",
      unknownCommand: "Unknown command. Type 'help' to see available commands.",
      helpOutput: "Commands: about | exp | skills | projects | hack | contact | cv | lang | reboot | clear",
    },
    identity: {
      fullName: "Axel Randall Ordoñez Ricaldi",
      degree: "Software Engineering",
      university: "UPC (8th Term)",
      cycle: "Mar 2022 - 2026",
      location: "Lima, Peru",
      status: "Available for internships & projects",
      email: "axlord2004@outlook.com",
      resumeUrl: "/CV_AxelOrd.pdf",
    },
    sections: [
      {
        id: "about",
        index: "01",
        label: "About Me",
        command: "cat about.md",
        shortDesc: "Background, focus & education",
      },
      {
        id: "work",
        index: "02",
        label: "Experience",
        command: "cat experience.log",
        shortDesc: "Production work experience",
      },
      {
        id: "skills",
        index: "03",
        label: "Skills",
        command: "ls ./skills",
        shortDesc: "Backend, web, mobile & cloud stack",
      },
      {
        id: "projects",
        index: "04",
        label: "Projects",
        command: "ls -la ./projects",
        shortDesc: "Shipped projects & architecture",
      },
      {
        id: "hackathons",
        index: "05",
        label: "Hackathons & Certs",
        command: "cat awards.log",
        shortDesc: "Hackathons & official credentials",
      },
      {
        id: "contact",
        index: "06",
        label: "Contact",
        command: "./connect.sh",
        shortDesc: "Email, profiles & resume",
      },
    ],
    about: {
      heading: "Profile",
      paragraphs: [
        "8th-term Software Engineering student at the Peruvian University of Applied Sciences (UPC), focused on clean architectures and maintainable software.",
        "I build Full Stack and mobile products: backend services with ASP.NET Core and Domain-Driven Design (DDD), modern web apps with Vue, React, and Next.js, and mobile apps with Flutter and Kotlin.",
        "Backed by specialized training in Cloud Computing (Google Cloud, Azure), Cybersecurity, and Agile Scrum delivery.",
      ],
      meta: [
        { label: "Degree", value: "Software Engineering · UPC (2022 - 2026)" },
        { label: "Core Focus", value: "ASP.NET / DDD · Flutter / Kotlin · Full Stack" },
        { label: "Languages", value: "Spanish (Native) · English (Advanced)" },
        { label: "Location", value: "Lima, Peru" },
      ],
    },
    work: {
      heading: "Work Experience",
      subtitle: "Production experience automating business workflows across backend, web, and native mobile.",
      items: [
        {
          id: "florida-one-insurance",
          role: "Mobile & Full-Stack Developer (Contract)",
          company: "Florida One Insurance",
          location: "Remote",
          period: "Aug 2026 - Present",
          summary:
            "Designed and built Flone App to automate digital policy registration, customer onboarding, and vehicle inspections, replacing manual processes.",
          highlights: [
            "Built REST APIs in Python (FastAPI) with Docker and Nginx, automated database migrations with Alembic, and automatic VIN and odometer validation.",
            "Implemented an admin portal in React and Tailwind CSS that reduced manual onboarding work for 50-70 customers per day.",
            "Developed native apps in SwiftUI (iOS) and Kotlin (Android) to capture photos and documents and submit them to the API.",
          ],
          stack: [
            "Python",
            "FastAPI",
            "Alembic",
            "Docker",
            "Nginx",
            "React",
            "Tailwind CSS",
            "SwiftUI",
            "Kotlin",
          ],
        },
      ],
    },
    skills: {
      heading: "Technical Stack",
      subtitle: "Core technologies I use across backend, web, mobile, and cloud projects.",
      groups: [
        {
          id: "languages",
          label: "Languages",
          items: ["C#", "TypeScript", "JavaScript", "Dart", "Kotlin", "Python", "Java", "C++"],
        },
        {
          id: "backend",
          label: "Backend & Architecture",
          items: ["ASP.NET Core", "Domain-Driven Design", "FastAPI", "Spring Boot", "Node.js", "Microservices"],
        },
        {
          id: "frontend",
          label: "Frontend",
          items: ["Vue 3", "React", "Next.js", "Angular", "Tailwind CSS", "HTML5 / CSS3", "i18n"],
        },
        {
          id: "mobile",
          label: "Mobile",
          items: ["Flutter", "Android (Kotlin)"],
        },
        {
          id: "databases",
          label: "Databases",
          items: ["MySQL", "SQL Server", "MongoDB"],
        },
        {
          id: "cloud",
          label: "Cloud & Tooling",
          items: ["Google Cloud", "Azure", "Git / GitHub", "Cloudinary", "Linux", "Vercel", "Scrum"],
        },
      ],
    },
    projects: {
      heading: "Projects",
      subtitle: "Production-minded software built with clean architecture and continuous delivery.",
      liveLabel: "Live demo",
      repoLabel: "GitHub",
      items: [
        {
          id: "iobuild",
          title: "IoBuild",
          role: "Full Stack · IoT & AI · PropTech",
          period: "2024 - 2026",
          summary:
            "PropTech platform combining real-time IoT telemetry (water flow meters, CT power clamps, and gateway) with statistical anomaly detection and a Gemini AI assistant for condominium management and transparent shared billing.",
          stack: [
            "ASP.NET Core",
            "DDD",
            "IoT Telemetry",
            "Gemini AI",
            "Flutter",
            "Kotlin",
            "MySQL",
          ],
          highlights: [
            "ASP.NET Core backend built with Domain-Driven Design (DDD) ingesting live 1-minute telemetry from gateway GW-01, water meters, and electrical CT clamps.",
            "Hybrid AI + rules engine: adaptive nighttime baseline learning (01:00-04:00) flags leaks and pump overloads while Gemini AI explains cost overruns and maintenance actions.",
            "Dual-role experience (Admin/Builder & Homeowner) with end-of-month consumption projections, critical alerts, and transparent common-area billing.",
          ],
          githubUrl: "https://github.com/Emergentes-CcTech/app-web/tree/develop",
          scenes: [
            {
              label: "01 Admin · IoT",
              src: "/projects/iobuild-admin-iot.png",
              caption: "Admin Panel · Live IoT Telemetry (5/5 devices online)",
              techPrefix: "> iot:",
              techNote:
                "Real-time monitoring of gateway GW-01, water flow meters (AGUA-01/02), and electrical CT clamps (ENERGIA-01/02) with monthly projections.",
              alt: "IoBuild admin dashboard showing online IoT devices and live telemetry",
            },
            {
              label: "02 Admin · AI",
              src: "/projects/iobuild-admin-ai.png",
              caption: "Nighttime Statistical Detection + Gemini AI Assistant & Alerts",
              techPrefix: "> ai:",
              techNote:
                "Hybrid architecture: statistical baselines (01:00-04:00) detect nighttime leaks and Gemini AI explains cost impact and maintenance steps.",
              alt: "IoBuild statistical anomaly detection and Gemini AI assistant",
            },
            {
              label: "03 Owner · IoT",
              src: "/projects/iobuild-owner-iot.png",
              caption: "Homeowner Portal · My Consumption & Monthly Projection",
              techPrefix: "> iot:",
              techNote:
                "Direct resident transparency: IoT-monitored common areas, Water/Energy breakdown, and projected end-of-month usage.",
              alt: "IoBuild homeowner portal showing common-area consumption and IoT projections",
            },
            {
              label: "04 Owner · AI",
              src: "/projects/iobuild-owner-ai.png",
              caption: "Homeowner Portal · Natural-Language Q&A via Gemini AI",
              techPrefix: "> ai:",
              techNote:
                "Residents ask about leaks or billing changes and Gemini AI responds directly from master-meter readings and building alerts.",
              alt: "IoBuild homeowner Gemini AI assistant answering leak questions",
            },
          ],
        },
        {
          id: "reliable",
          title: "Reliable One Insurance",
          role: "Independent Frontend · Corporate Landing",
          period: "2025 - 2026",
          summary:
            "Independently designed and built corporate site with instant bilingual switching.",
          stack: ["HTML5", "CSS3", "JavaScript", "i18n", "GitHub Pages"],
          highlights: [
            "Full JavaScript i18n engine for zero-reload language toggling.",
            "Responsive, lightweight build deployed via GitHub Pages.",
          ],
          githubUrl: "https://github.com/nOOmzzzz",
        },
        {
          id: "ojociudadano",
          title: "OjoCiudadano",
          role: "Frontend · Civic Open Data Platform",
          period: "2024",
          summary:
            "Collaborative civic platform giving Peruvian citizens transparent access to public infrastructure works.",
          stack: ["HTML5", "CSS3", "JavaScript", "Open Data"],
          highlights: [
            "Clear visibility into public project progress, status, and budgets.",
            "Accessible navigation designed for everyday citizens.",
          ],
          githubUrl: "https://github.com/nOOmzzzz",
        },
      ],
    },
    hackathons: {
      heading: "Hackathons & Certifications",
      subtitle: "Competitive AI engineering events and official credentials.",
      hackathonsLabel: "Hackathons",
      certsLabel: "Certifications",
      placeholderNote: "",
      items: [
        {
          id: "hackathon-ia-pucp-2026",
          name: "PUCP AI Hackathon 2026",
          project: "Climanchu (Cordillera Blanca 3 km)",
          organizer: "Pontificia Universidad Católica del Perú (PUCP)",
          date: "2026",
          role: "ML Model Training · 27 km -> 3 km Climate Downscaling",
          summary:
            "High-resolution (3 km) frost and wind forecasting platform for Civil Defense across 6 Andean communities in Áncash, Peru. My core role was training and validating the ML model that downscales global GFS (27 km) forecasts into 2,450 3 km cells to prioritize humanitarian aid.",
          highlights: [
            "Trained the atmospheric downscaling engine (17x13 -> 70x35) predicting temperature (T), humidity (RH), and wind (U, V) from GFS + real elevation (DEM).",
            "Integrated Andean physics (direct GFS residual and slope solar incidence), a 00 UTC specialist, and a diverse ConvNeXt, Spectral 2D, and Kernel Ridge ensemble.",
            "Strict temporal validation with zero leakage: improved Kaggle score from 0.40 baseline to 0.515, achieving ±0.8 °C / ±5.4 km/h error bounds in 18 s inference.",
          ],
          stack: [
            "PyTorch",
            "ConvNeXt",
            "Spectral 2D",
            "Kernel Ridge",
            "GFS / DEM",
            "Python",
            "Kaggle",
          ],
          screenshots: [
            {
              label: "01 3D Map",
              src: "/hackathons/climanchu-map-3d.png",
              caption: "Main view · Global 27 km vs Climanchu 3 km comparison",
              techPrefix: "> ml:",
              techNote:
                "Each column renders 1 cell from the 70x35 (2,450 cells, 3 km) ensemble output elevated with real Andean DEM terrain.",
              alt: "Climanchu main dashboard with 24-hour alert overview",
            },
            {
              label: "02 3 km Forecast",
              src: "/hackathons/climanchu-ficha.png",
              caption: "Interactive 3D map + community forecast panel",
              techPrefix: "> ml:",
              techNote:
                "Displays real validation error bounds (±0.8 °C and ±5.4 km/h) alongside direct 27 km GFS vs 3 km downscaled forecasts.",
              alt: "Climanchu 3D forecast map and Chavín de Huántar detail panel",
            },
            {
              label: "03 Aid Route",
              src: "/hackathons/climanchu-ruta.png",
              caption: "Prioritized humanitarian aid route (RED / AMBER / GREEN)",
              techPrefix: "> ml:",
              techNote:
                "Dispatch ranking and blanket deficit estimates are driven directly by the model's predicted minimum temperatures and wind gusts.",
              alt: "Climanchu prioritized aid dispatch route",
            },
          ],
        },
      ],
      certifications: [
        {
          id: "cert-1",
          title: "Cybersecurity Fundamentals",
          issuer: "Seguridad Cero",
          date: "Jan 2025",
        },
        {
          id: "cert-5",
          title: "Scrum Master: Scaling Agile & Team-of-Teams",
          issuer: "LearnQuest (Coursera)",
          date: "Nov 2024",
        },
        {
          id: "cert-4",
          title: "Introduction to Web Development",
          issuer: "Universidad de los Andes (Coursera)",
          date: "Nov 2024",
        },
        {
          id: "cert-3",
          title: "Scrum Fundamentals Certified",
          issuer: "SCRUMstudy",
          date: "May 2024",
        },
        {
          id: "cert-2",
          title: "Introduction to MongoDB",
          issuer: "MongoDB, Inc.",
          date: "Apr 2024",
        },
        {
          id: "cert-6",
          title: "Google Cloud Computing Foundations (4 Courses)",
          issuer: "Google Cloud Academy & UPC",
          date: "Apr 2023",
        },
      ],
    },
    contact: {
      heading: "Contact & Profiles",
      subtitle: "Direct channels for software internships, freelance work, or collaborations.",
      copyEmail: "Copy email",
      copiedEmail: "Copied",
      openCv: "View Resume PDF",
      profiles: [
        {
          name: "GitHub",
          handle: "@nOOmzzzz",
          url: "https://github.com/nOOmzzzz",
          type: "github",
        },
        {
          name: "LinkedIn",
          handle: "in/axel-randall-ordoñez-ricaldi",
          url: "https://www.linkedin.com/in/axel-randall-ordo%C3%B1ez-ricaldi-228669279/",
          type: "linkedin",
        },
        {
          name: "WhatsApp",
          handle: "+51 956 199 835",
          url: "https://wa.me/51956199835",
          type: "whatsapp",
        },
        {
          name: "Email",
          handle: "axlord2004@outlook.com",
          url: "mailto:axlord2004@outlook.com",
          type: "email",
        },
      ],
    },
    modal: {
      title: "Curriculum Vitae · Axel Randall Ordoñez Ricaldi",
      subtitle: "PDF Document · Software Engineering (UPC)",
      downloadBtn: "Download PDF",
      openTabBtn: "Open in tab",
      closeLabel: "Close",
    },
  },
};

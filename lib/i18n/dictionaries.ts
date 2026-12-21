import type { Locale } from "./config";

export const dictionaries = {
  en: {
    locale: "en",
    label: "English",
    meta: {
      title:
        "José María Pahino Leibu | Software Engineering Intern Summer 2027 · Valladolid",
      description:
        "José María Pahino Leibu (jmpahino), Computer Science student in Valladolid, Spain, seeking a Software Engineering Intern role for Summer 2027. Full-stack experience and open-source projects.",
    },
    a11y: {
      skipToContent: "Skip to content",
      mainNav: "Main navigation",
      home: "Go to home page",
      languageSwitcher: "Language",
      themeToNight: "Switch to night theme",
      themeToDay: "Switch to day theme",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mobileMenu: "Mobile menu",
      openImage: "Open image",
      closeImage: "Close image",
      portraitAlt:
        "Portrait of José María Pahino Leibu",
      scrollToAbout: "Scroll to about section",
      languageHint: "Read this in Spanish",
      r2Diagram:
        "Diagram of the direct video upload flow to Cloudflare R2 with presigned URLs and automatic backend proxy fallback on CORS failure",
      beRealDiagram:
        "Architecture flow from Android APK reverse engineering to HTTP endpoints, the beReal-api NestJS service, and the BeRealGate Next.js client",
      stackList: "Technology stack",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    theme: {
      day: "Day",
      night: "Night",
    },
    commandPalette: {
      trigger: "⌘K",
      triggerLabel: "Open command palette",
      title: "Quick navigation",
      closeLabel: "Close command palette",
      searchLabel: "Search actions",
      placeholder: "Find a section or action…",
      actionsLabel: "Available actions",
      empty: "No matching actions.",
      goTo: "Go to {section}",
      toggleTheme: "Toggle day/night theme",
      switchToEnglish: "Switch language to English",
      switchToSpanish: "Switch language to Spanish",
      copyEmail: "Copy email address",
      copySuccess: "Email address copied.",
      copyFailed: "Could not copy the email address.",
      downloadCv: "Download CV",
      openGithub: "Open GitHub",
      openLinkedin: "Open LinkedIn",
    },
    marquee: {
      label: "Technologies",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "NestJS",
        "Kotlin",
        "Docker",
        "PostgreSQL",
        "AWS",
        "Git",
        "Three.js",
        "TensorFlow",
      ],
    },
    console: {
      message:
        "Hello, DevTools. Zero errors so far; a modest milestone. Summer 2027 internships: hola@jmpahino.dev",
    },
    hero: {
      eyebrow: "Valladolid, Spain",
      languageHint: "¿Prefieres leer esto en español?",
      status: "Open to software engineering internships · Summer 2027",
      statusCompact: "SWE internships · Summer 2027",
      statusSeparator: "·",
      statusDetail: "Europe / remote",
      role: "Software engineering student.",
      intro:
        "I build reliable web products with care for the people using them, the systems behind them, and the details that hold up in production.",
      ctaContact: "Contact",
      ctaCv: "Download CV",
      ctaGithub: "GitHub",
      ctaLinkedin: "LinkedIn",
      externalIcon: "↗",
      downloadIcon: "↓",
      portraitCaption: "BSc CS @ UVa · '28",
      scrollLabel: "About",
      scrollIcon: "↓",
    },
    about: {
      label: "About",
      title: "A practical way of building.",
      body: [
        "I'm José María Pahino Leibu, a Computer Science student at the University of Valladolid and a developer who learns by shipping real products.",
        "Since 2023 I've worked part-time at Diveinside SL on a B2B mental health analytics platform used by 100+ teachers across four countries, with 1,900+ evaluations processed in production.",
        "In parallel, I built and maintain a full-stack e-learning platform for a police academy: 60+ active students, a 6,000+ question bank, and the local SEO spot it competes for.",
        "I like work where product decisions, code quality, and operational reliability meet. I'm looking for a Summer 2027 software engineering internship where I can contribute to a team that cares about those things too.",
      ],
    },
    experience: {
      label: "Experience",
      title: "Private work, told as case studies.",
      note: "Private codebases and sensitive data stay private. These summaries focus on the problem, the system, and the outcome.",
      items: [
        {
          id: "diveinside",
          role: "Software developer",
          company: "Diveinside SL",
          period: "Jan 2023 – Oct 2026",
          location: "Valladolid",
          kind: "Part-time",
          summary:
            "A B2B mental health analytics platform used by schools to run and understand wellbeing assessments.",
          points: [
            "Built and maintained product features across a NestJS, Next.js, and TypeScript stack, containerized with Docker.",
            "Supported a platform used by 100+ teachers across 4 countries (Spain, Mexico, Chile, Ecuador), processing 1,900+ evaluations through Typeform webhooks.",
            "Worked with polyglot persistence: PostgreSQL, MongoDB, and AWS S3 for GDPR-scoped logs.",
            "Implemented privacy safeguards including PII masking in Microsoft Clarity, AWS KMS envelope encryption (AES-GCM), and deterministic SHA-256 hashing.",
            "Shipped through CI/CD with GitHub Actions and pnpm to a VPS managed with PM2.",
          ],
          stack: [
            "TypeScript",
            "Next.js",
            "NestJS",
            "Docker",
            "PostgreSQL",
            "MongoDB",
            "AWS S3",
            "AWS KMS",
            "GitHub Actions",
            "PM2",
          ],
          media: [
            {
              src: "/images/experience/diveinside-dashboard.png",
              caption: "Assessment dashboard",
              alt: "Diveinside dashboard with assessment KPIs and wellbeing response charts.",
            },
            {
              src: "/images/experience/diveinside-registro.png",
              caption: "Resource library",
              alt: "Diveinside resource library with filters and cards for classroom wellbeing activities.",
            },
          ],
        },
        {
          id: "academia",
          role: "Freelance full-stack developer",
          company: "Academia Oposiciones Policía Local",
          period: "Mar 2024 – Present",
          location: "Valladolid",
          kind: "Freelance",
          summary:
            "A full-stack e-learning platform for police exam preparation, built for daily use by students and instructors.",
          points: [
            "Designed and built the platform end to end with Next.js, NestJS, and PostgreSQL for 60+ active students.",
            "Created a 6,000+ question bank with an adaptive engine that prioritizes personal and global mistakes, plus a bulk plain-text parser for content ingestion.",
            "Deployed on a Hetzner VPS with Cloudflare R2 for media storage, reaching #1 in local SEO for its target search.",
            "Solved long-video uploads (1h+) with direct-to-R2 presigned URLs and an automatic backend proxy fallback when CORS fails.",
          ],
          stack: [
            "Next.js",
            "NestJS",
            "PostgreSQL",
            "Cloudflare R2",
            "Hetzner VPS",
            "AWS SDK v3",
          ],
          diagram: {
            title: "Video upload flow",
            browser: "Browser",
            browserSub: "client",
            api: "Backend API",
            apiSub: "presign / proxy",
            storage: "Cloudflare R2",
            storageSub: "object storage",
            direct: "Direct path",
            step1: "1. Request upload",
            step2: "2. Presigned URL",
            step3: "3. Upload video directly",
            step4: "4. Stored",
            fallback: "Fallback on CORS failure",
            step5: "5. Send to API",
            step6: "6. Forward to R2",
            caption:
              "The client requests a presigned URL, uploads directly to R2, and only falls back to the backend proxy when the browser upload cannot complete.",
          },
        },
      ],
    },
    trajectory: {
      label: "Trajectory",
      educationTitle: "Education",
      education: {
        degree: "BSc in Computer Science",
        school: "University of Valladolid (UVa)",
        period: "Sep 2023 – Jun 2028 (expected)",
        detail:
          "Elected class delegate for two consecutive years (2024/2025 and 2025/2026).",
      },
      awardsTitle: "Awards & activities",
      awards: [
        {
          name: "Cloudflight Coding Contest",
          detail: "Local/regional bronze medal.",
        },
        {
          name: "Ada Byron",
          detail: "National competitor.",
        },
        {
          name: "Programming Gymkhana UVa",
          detail: "Absolute winner in first year and later mentor with credits.",
        },
        {
          name: "BEST Course Skopje 2025",
          detail:
            "“App Design: Why some apps feel amazing”, endorsed by FINKI.",
        },
      ],
      stackTitle: "Technical stack",
      stackGroups: [
        {
          label: "Languages",
          items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"],
        },
        {
          label: "Full-stack & mobile",
          items: ["Next.js", "React", "NestJS", "Node.js", "React Native"],
        },
        {
          label: "Databases",
          items: ["PostgreSQL", "MongoDB", "Redis"],
        },
        {
          label: "Cloud, DevOps & tools",
          items: [
            "Docker",
            "GitHub Actions",
            "AWS (S3, KMS)",
            "Cloudflare R2",
            "Linux",
            "Git",
            "PM2",
          ],
        },
        {
          label: "Spoken languages",
          items: ["Spanish (native)", "English (professional)"],
        },
      ],
    },
    projects: {
      title: "Selected projects",
      intro:
        "Open-source systems, a game built from first principles, and experiments in interaction and machine learning.",
      openSource: {
        label: "Open source",
        title: "One social product, two sides of the same system",
        summary:
          "beReal-api exposed the service; BeRealGate turned it into a web client. Together, they trace the work from reverse engineering through an API to a usable interface.",
        stars: "~100 GitHub stars (84 + 18)",
        status: "Archived",
        statusNote:
          "The Fly.io API and Vercel client demos were retired as the original API evolved. Both repositories remain available on GitHub.",
        links: [
          { id: "berealApi", label: "beReal-api repository" },
          { id: "berealGate", label: "BeRealGate repository" },
        ],
        stack: ["NestJS", "TypeScript", "Docker", "Swagger", "Next.js"],
        diagram: {
          ariaLabel:
            "Architecture flow from an Android APK through HTTP traffic and endpoints to beReal-api and its BeRealGate client",
          android: "Android APK",
          reverseEngineering: "Reverse engineering",
          traffic: "HTTP traffic",
          endpoints: "Endpoints",
          api: "beReal-api",
          apiStack: "NestJS · TypeScript",
          apiTools: "Docker · Swagger",
          client: "BeRealGate",
          clientStack: "Next.js",
        },
      },
      personalTitle: "Personal projects",
      actions: {
        repository: "View repository",
        repositoryPending: "Repository link pending",
        demo: "Open demo",
        demoPending: "Demo not deployed yet",
      },
      personal: [
        {
          id: "tetris",
          title: "tetris",
          description:
            "A Tetris game built from scratch with React, TypeScript, and Vite.",
          category: "Game",
          stack: ["React", "TypeScript", "Vite"],
        },
        {
          id: "revolutTracker",
          title: "revolut-tracker",
          description:
            "A native Android app built with Kotlin, MVVM, Retrofit, Coroutines, and StateFlow.",
          category: "Android",
          stack: ["Kotlin", "MVVM", "Retrofit", "Coroutines", "StateFlow"],
        },
        {
          id: "minecraft",
          title: "Minecraft in React + Three.js",
          description:
            "An interactive browser prototype for building with blocks and textures in 3D.",
          category: "3D",
          stack: ["React", "Three.js", "WebGL"],
        },
        {
          id: "digitCnn",
          title: "Handwritten digit recognition",
          description:
            "A TensorFlow convolutional neural network that recognises handwritten digits drawn on an HTML canvas.",
          category: "ML",
          stack: ["TensorFlow", "CNN", "HTML canvas"],
        },
      ],
    },
    contact: {
      formLabel: "Contact form",
      title: "Let's talk",
      description:
        "Tell me what you're working on and what you'd like to discuss.",
      nameLabel: "Name",
      emailLabel: "Email",
      reasonLabel: "Reason",
      optional: "(optional)",
      reasonNotSpecified: "Choose a reason",
      reasons: {
        internship: "Internship",
        freelance: "Freelance",
        other: "Something else",
      },
      messageLabel: "Message",
      honeypotLabel: "Leave this field empty",
      verificationLabel: "Security verification",
      submit: "Send message",
      sending: "Sending message…",
      success: "Your message has been sent. I'll be in touch soon.",
      emailAlternative: "Or email me directly",
      cvLink: "Download CV",
      notificationSubject: "New portfolio contact",
      notificationPreview: "A new message was sent through the contact form.",
      notificationTitle: "New contact message",
      confirmationSubject: "Thanks for getting in touch",
      confirmationPreview: "Your message has reached jmpahino.dev.",
      confirmationTitle: "Thanks for your message",
      confirmationGreeting: "Hi",
      confirmationBody:
        "I received your message through jmpahino.dev. I'll read it and get back to you as soon as I can.",
      confirmationFooter:
        "I read every email myself (no AI secretary yet, just coffee).",
      confirmationWebsiteLink: "Visit jmpahino.dev",
      errors: {
        invalidSubmission: "Check the form fields and try again.",
        nameRequired: "Enter your name.",
        nameTooLong: "Keep your name under 100 characters.",
        nameInvalid: "Use a name without control characters.",
        emailRequired: "Enter your email address.",
        emailInvalid: "Enter a valid email address.",
        messageRequired: "Write a message before sending.",
        messageTooLong: "Keep your message under 5,000 characters.",
        reasonInvalid: "Choose one of the listed reasons.",
        turnstileRequired: "Complete the security check before sending.",
        turnstile: "The security check failed. Complete it again and retry.",
        rateLimit: "Too many attempts. Wait a few minutes before trying again.",
        failure:
          "Your message couldn't be sent right now. Please try again or email me directly.",
        configuration:
          "The contact form is unavailable. Please email hola@jmpahino.dev directly.",
      },
    },
    sectionIndex: {
      about: "01",
      experience: "02",
      trajectory: "03",
      projects: "04",
      contact: "05",
    },
    footer: {
      emailLabel: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyright: "José María Pahino Leibu",
    },
  },
  es: {
    locale: "es",
    label: "Español",
    meta: {
      title:
        "José María Pahino Leibu | Prácticas de Ingeniería del Software · Summer 2027 · Valladolid",
      description:
        "José María Pahino Leibu (jmpahino), estudiante de Ingeniería Informática en Valladolid, disponible para Software Engineering Intern Summer 2027. Experiencia full-stack y proyectos open source.",
    },
    a11y: {
      skipToContent: "Saltar al contenido",
      mainNav: "Navegación principal",
      home: "Ir a la página de inicio",
      languageSwitcher: "Idioma",
      themeToNight: "Cambiar a tema noche",
      themeToDay: "Cambiar a tema día",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      mobileMenu: "Menú móvil",
      openImage: "Abrir imagen",
      closeImage: "Cerrar imagen",
      portraitAlt: "Retrato de José María Pahino Leibu",
      scrollToAbout: "Ir a la sección sobre mí",
      languageHint: "Leer esto en inglés",
      r2Diagram:
        "Diagrama del flujo de subida directa de vídeo a Cloudflare R2 con URL prefirmada y fallback automático por proxy backend ante un fallo de CORS",
      beRealDiagram:
        "Flujo de arquitectura desde la ingeniería inversa de una APK Android hasta el tráfico HTTP y sus endpoints, la API beReal-api con NestJS y el cliente BeRealGate con Next.js",
      stackList: "Stack tecnológico",
    },
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
    },
    theme: {
      day: "Día",
      night: "Noche",
    },
    commandPalette: {
      trigger: "⌘K",
      triggerLabel: "Abrir paleta de comandos",
      title: "Navegación rápida",
      closeLabel: "Cerrar paleta de comandos",
      searchLabel: "Buscar acciones",
      placeholder: "Busca una sección o acción…",
      actionsLabel: "Acciones disponibles",
      empty: "No hay acciones coincidentes.",
      goTo: "Ir a {section}",
      toggleTheme: "Cambiar tema día/noche",
      switchToEnglish: "Cambiar idioma a inglés",
      switchToSpanish: "Cambiar idioma a español",
      copyEmail: "Copiar correo",
      copySuccess: "Correo copiado.",
      copyFailed: "No se pudo copiar el correo.",
      downloadCv: "Descargar CV",
      openGithub: "Abrir GitHub",
      openLinkedin: "Abrir LinkedIn",
    },
    marquee: {
      label: "Tecnologías",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "NestJS",
        "Kotlin",
        "Docker",
        "PostgreSQL",
        "AWS",
        "Git",
        "Three.js",
        "TensorFlow",
      ],
    },
    console: {
      message:
        "Hola, DevTools. Cero errores por ahora; un hito modesto. Prácticas Summer 2027: hola@jmpahino.dev",
    },
    hero: {
      eyebrow: "Valladolid, España",
      languageHint: "Prefer to read this in English?",
      status: "Buscando prácticas de ingeniería de software · Verano 2027",
      statusCompact: "Prácticas SWE · Verano 2027",
      statusSeparator: "·",
      statusDetail: "Europa / remoto",
      role: "Estudiante de ingeniería informática.",
      intro:
        "Construyo productos web fiables con cuidado por las personas que los usan, los sistemas que hay detrás y los detalles que aguantan en producción.",
      ctaContact: "Contactar",
      ctaCv: "Descargar CV",
      ctaGithub: "GitHub",
      ctaLinkedin: "LinkedIn",
      externalIcon: "↗",
      downloadIcon: "↓",
      portraitCaption: "Grado en Informática · UVa · '28",
      scrollLabel: "Sobre mí",
      scrollIcon: "↓",
    },
    about: {
      label: "Sobre mí",
      title: "Una forma práctica de construir.",
      body: [
        "Soy José María Pahino Leibu, estudiante de Ingeniería Informática en la Universidad de Valladolid y desarrollador que aprende sacando productos reales adelante.",
        "Desde 2023 trabajo a jornada parcial en Diveinside SL en una plataforma B2B de analítica de salud mental usada por más de 100 docentes en cuatro países, con más de 1.900 evaluaciones procesadas en producción.",
        "En paralelo, he construido y mantengo una plataforma e-learning full-stack para una academia de oposiciones a policía local: más de 60 alumnos activos, un banco de más de 6.000 preguntas y el posicionamiento SEO local por el que compite.",
        "Me gusta el trabajo donde se cruzan las decisiones de producto, la calidad del código y la fiabilidad operativa. Busco prácticas de ingeniería de software en verano de 2027 para aportar en un equipo que también valore eso.",
      ],
    },
    experience: {
      label: "Experiencia",
      title: "Trabajo privado, contado como casos de estudio.",
      note: "El código privado y los datos sensibles se quedan en privado. Estos resúmenes se centran en el problema, el sistema y el resultado.",
      items: [
        {
          id: "diveinside",
          role: "Desarrollador de software",
          company: "Diveinside SL",
          period: "ene. 2023 – oct. 2026",
          location: "Valladolid",
          kind: "Jornada parcial",
          summary:
            "Una plataforma B2B de analítica de salud mental usada por centros educativos para realizar y entender evaluaciones de bienestar.",
          points: [
            "Desarrollé y mantuve funcionalidades de producto en un stack con NestJS, Next.js y TypeScript, contenedorizado con Docker.",
            "Di soporte a una plataforma usada por más de 100 docentes en 4 países (España, México, Chile y Ecuador), procesando más de 1.900 evaluaciones mediante webhooks de Typeform.",
            "Trabajé con persistencia políglota: PostgreSQL, MongoDB y AWS S3 para logs con alcance GDPR.",
            "Implementé medidas de privacidad como masking de PII en Microsoft Clarity, cifrado envelope con AWS KMS (AES-GCM) y hash determinista SHA-256.",
            "Desplegué mediante CI/CD con GitHub Actions y pnpm hacia un VPS gestionado con PM2.",
          ],
          stack: [
            "TypeScript",
            "Next.js",
            "NestJS",
            "Docker",
            "PostgreSQL",
            "MongoDB",
            "AWS S3",
            "AWS KMS",
            "GitHub Actions",
            "PM2",
          ],
          media: [
            {
              src: "/images/experience/diveinside-dashboard.png",
              caption: "Panel de evaluaciones",
              alt: "Panel de Diveinside con indicadores de evaluaciones y gráficas de respuestas de bienestar.",
            },
            {
              src: "/images/experience/diveinside-registro.png",
              caption: "Biblioteca de recursos",
              alt: "Biblioteca de recursos de Diveinside con filtros y actividades de bienestar para el aula.",
            },
          ],
        },
        {
          id: "academia",
          role: "Desarrollador full-stack freelance",
          company: "Academia Oposiciones Policía Local",
          period: "mar. 2024 – presente",
          location: "Valladolid",
          kind: "Freelance",
          summary:
            "Una plataforma e-learning full-stack para preparación de oposiciones a policía, pensada para el uso diario de alumnos y profesorado.",
          points: [
            "Diseñé y construí la plataforma de principio a fin con Next.js, NestJS y PostgreSQL para más de 60 alumnos activos.",
            "Creé un banco de más de 6.000 preguntas con un motor adaptativo que prioriza errores personales y globales, además de un parser masivo en texto plano para la ingesta de contenido.",
            "Desplegué en un VPS de Hetzner con Cloudflare R2 para almacenamiento multimedia, alcanzando el puesto #1 en SEO local para su búsqueda objetivo.",
            "Resolví la subida de vídeos largos (1h+) con subida directa a R2 mediante URL prefirmadas y un fallback automático por proxy backend cuando falla CORS.",
          ],
          stack: [
            "Next.js",
            "NestJS",
            "PostgreSQL",
            "Cloudflare R2",
            "Hetzner VPS",
            "AWS SDK v3",
          ],
          diagram: {
            title: "Flujo de subida de vídeo",
            browser: "Navegador",
            browserSub: "cliente",
            api: "API backend",
            apiSub: "prefirma / proxy",
            storage: "Cloudflare R2",
            storageSub: "almacenamiento",
            direct: "Ruta directa",
            step1: "1. Solicita subida",
            step2: "2. URL prefirmada",
            step3: "3. Sube el vídeo directo",
            step4: "4. Guardado",
            fallback: "Fallback si falla CORS",
            step5: "5. Envía al proxy",
            step6: "6. Proxy a R2",
            caption:
              "El cliente solicita una URL prefirmada, sube el vídeo directamente a R2 y solo recurre al proxy backend cuando la subida desde el navegador no puede completarse.",
          },
        },
      ],
    },
    trajectory: {
      label: "Trayectoria",
      educationTitle: "Educación",
      education: {
        degree: "Grado en Ingeniería Informática",
        school: "Universidad de Valladolid (UVa)",
        period: "sept. 2023 – jun. 2028 (previsto)",
        detail:
          "Delegado de curso electo durante dos años consecutivos (2024/2025 y 2025/2026).",
      },
      awardsTitle: "Premios y actividad",
      awards: [
        {
          name: "Cloudflight Coding Contest",
          detail: "Medalla de bronce local/regional.",
        },
        {
          name: "Ada Byron",
          detail: "Competidor a nivel nacional.",
        },
        {
          name: "Gymkhana de Programación UVa",
          detail:
            "Ganador absoluto en primer curso y mentor con créditos en ediciones posteriores.",
        },
        {
          name: "BEST Course Skopje 2025",
          detail:
            "“App Design: Why some apps feel amazing”, avalado por FINKI.",
        },
      ],
      stackTitle: "Stack técnico",
      stackGroups: [
        {
          label: "Lenguajes",
          items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"],
        },
        {
          label: "Full-stack y móvil",
          items: ["Next.js", "React", "NestJS", "Node.js", "React Native"],
        },
        {
          label: "Bases de datos",
          items: ["PostgreSQL", "MongoDB", "Redis"],
        },
        {
          label: "Cloud, DevOps y herramientas",
          items: [
            "Docker",
            "GitHub Actions",
            "AWS (S3, KMS)",
            "Cloudflare R2",
            "Linux",
            "Git",
            "PM2",
          ],
        },
        {
          label: "Idiomas",
          items: ["Español (nativo)", "Inglés (profesional)"],
        },
      ],
    },
    projects: {
      title: "Proyectos seleccionados",
      intro:
        "Sistemas open source, un juego construido desde cero y experimentos de interacción y aprendizaje automático.",
      openSource: {
        label: "Open source",
        title: "Un producto social, dos caras del mismo sistema",
        summary:
          "beReal-api expuso el servicio y BeRealGate lo convirtió en un cliente web. Juntos recorren el trabajo desde la ingeniería inversa hasta una API y una interfaz usable.",
        stars: "~100 estrellas en GitHub (84 + 18)",
        status: "Archivado",
        statusNote:
          "Las demos de la API en Fly.io y del cliente en Vercel se retiraron al evolucionar la API original. Ambos repositorios siguen disponibles en GitHub.",
        links: [
          { id: "berealApi", label: "Repositorio beReal-api" },
          { id: "berealGate", label: "Repositorio BeRealGate" },
        ],
        stack: ["NestJS", "TypeScript", "Docker", "Swagger", "Next.js"],
        diagram: {
          ariaLabel:
            "Flujo de arquitectura desde una APK Android, pasando por tráfico HTTP y endpoints, hasta beReal-api y su cliente BeRealGate",
          android: "APK Android",
          reverseEngineering: "Ingeniería inversa",
          traffic: "Tráfico HTTP",
          endpoints: "Endpoints",
          api: "beReal-api",
          apiStack: "NestJS · TypeScript",
          apiTools: "Docker · Swagger",
          client: "BeRealGate",
          clientStack: "Next.js",
        },
      },
      personalTitle: "Proyectos personales",
      actions: {
        repository: "Ver repositorio",
        repositoryPending: "Enlace al repositorio pendiente",
        demo: "Abrir demo",
        demoPending: "Demo aún no desplegada",
      },
      personal: [
        {
          id: "tetris",
          title: "tetris",
          description:
            "Un Tetris construido desde cero con React, TypeScript y Vite.",
          category: "Juego",
          stack: ["React", "TypeScript", "Vite"],
        },
        {
          id: "revolutTracker",
          title: "revolut-tracker",
          description:
            "Una app nativa para Android desarrollada con Kotlin, MVVM, Retrofit, Coroutines y StateFlow.",
          category: "Android",
          stack: ["Kotlin", "MVVM", "Retrofit", "Coroutines", "StateFlow"],
        },
        {
          id: "minecraft",
          title: "Minecraft con React + Three.js",
          description:
            "Un prototipo interactivo en el navegador para construir en 3D con bloques y texturas.",
          category: "3D",
          stack: ["React", "Three.js", "WebGL"],
        },
        {
          id: "digitCnn",
          title: "Reconocimiento de dígitos escritos a mano",
          description:
            "Una red neuronal convolucional con TensorFlow que reconoce dígitos dibujados a mano en un canvas HTML.",
          category: "ML",
          stack: ["TensorFlow", "CNN", "canvas HTML"],
        },
      ],
    },
    contact: {
      formLabel: "Formulario de contacto",
      title: "Hablemos",
      description:
        "Cuéntame en qué estás trabajando y qué te gustaría comentar.",
      nameLabel: "Nombre",
      emailLabel: "Email",
      reasonLabel: "Motivo",
      optional: "(opcional)",
      reasonNotSpecified: "Elige un motivo",
      reasons: {
        internship: "Prácticas",
        freelance: "Freelance",
        other: "Otro",
      },
      messageLabel: "Mensaje",
      honeypotLabel: "Deja este campo vacío",
      verificationLabel: "Verificación de seguridad",
      submit: "Enviar mensaje",
      sending: "Enviando mensaje…",
      success: "He recibido tu mensaje. Te responderé pronto.",
      emailAlternative: "O escríbeme directamente",
      cvLink: "Descargar CV",
      notificationSubject: "Nuevo contacto desde el portfolio",
      notificationPreview: "Ha llegado un mensaje desde el formulario de contacto.",
      notificationTitle: "Nuevo mensaje de contacto",
      confirmationSubject: "Gracias por contactar",
      confirmationPreview: "Tu mensaje ha llegado a jmpahino.dev.",
      confirmationTitle: "Gracias por tu mensaje",
      confirmationGreeting: "Hola",
      confirmationBody:
        "He recibido tu mensaje a través de jmpahino.dev. Lo leeré y te responderé lo antes posible.",
      confirmationFooter:
        "Leo todos los correos yo mismo (todavía no tengo secretaria IA, solo café).",
      confirmationWebsiteLink: "Visita jmpahino.dev",
      errors: {
        invalidSubmission: "Revisa los campos del formulario e inténtalo de nuevo.",
        nameRequired: "Escribe tu nombre.",
        nameTooLong: "El nombre debe tener menos de 100 caracteres.",
        nameInvalid: "El nombre no puede contener caracteres de control.",
        emailRequired: "Escribe tu dirección de email.",
        emailInvalid: "Escribe una dirección de email válida.",
        messageRequired: "Escribe un mensaje antes de enviarlo.",
        messageTooLong: "El mensaje debe tener menos de 5.000 caracteres.",
        reasonInvalid: "Elige uno de los motivos disponibles.",
        turnstileRequired: "Completa la verificación de seguridad antes de enviar.",
        turnstile: "La verificación de seguridad ha fallado. Complétala de nuevo.",
        rateLimit: "Has enviado demasiados intentos. Espera unos minutos y vuelve a probar.",
        failure:
          "No se ha podido enviar el mensaje ahora. Inténtalo de nuevo o escríbeme por email.",
        configuration:
          "El formulario no está disponible. Escríbeme a hola@jmpahino.dev.",
      },
    },
    sectionIndex: {
      about: "01",
      experience: "02",
      trajectory: "03",
      projects: "04",
      contact: "05",
    },
    footer: {
      emailLabel: "Correo",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyright: "José María Pahino Leibu",
    },
  },
} as const satisfies Record<Locale, Record<string, unknown>>;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

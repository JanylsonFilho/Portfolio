export type Language = "pt" | "en"

export const translations = {
  pt: {
    nav: {
      about: "Sobre",
      skills: "Skills",
      projects: "Projetos",
      experience: "Experiência",
      contact: "Contato",
    },
    portfolio: "Janylson Filho",

    hero: {
      role: "Full Stack Developer",
      title: "Desenvolvedor",
      titleHighlight: "Full Stack",
      description: "Criando experiências web modernas e eficientes com as melhores tecnologias do mercado",
      viewProjects: "Ver Projetos",
      getInTouch: "Entre em Contato",
    },

    about: {
      title: "Sobre Mim",
      paragraph1:
        "Sou Janylson Filho — Desenvolvedor Full Stack Júnior e estudante de Ciência da Computação. Projetos que desenvolvo priorizam arquitetura escalável, API design (REST), modelagem relacional e boas práticas de teste.",
      paragraph2:
        "No backend trabalho com TypeScript/Node (Express/Spring Boot quando aplicável), validação com Zod, autenticação JWT, testes com Jest e integrações com AWS para rotinas de processamento. No frontend utilizo React e Next.js para construir interfaces performáticas e acessíveis.",
      experienceTitle: "Experiência",
      experienceContent: "Anos de experiência em desenvolvimento web",
      projectsTitle: "Projetos",
      projectsContent: "Projetos completos entregues",
      resumeTitle: "Currículo",
      resumeContent: "Baixe a versão em português do meu currículo.",
      resumeAction: "Baixar currículo",
    },

    skills: {
      title: "Skills & Tecnologias",
      description: "Principais tecnologias e ferramentas que utilizo no desenvolvimento de projetos",
      frontend: "Frontend",
      languages: "Linguagens",
      backend: "Backend",
      databases: "Bancos de Dados",
      devops: "Cloud & DevOps",
      practices: "Práticas & Metodologias",
    },

    projects: {
      title: "Projetos em Destaque",
      description: "Uma coleção de aplicações Full Stack, Back-end e Algoritmos Complexos",
      
      // Descrições Otimizadas (Curtas)
      project1Title: "UniQuadras",
      project1Desc: "Sistema de reservas de quadras com notificações e painel administrativo.",
      
      project2Title: "Comanda Digital",
      project2Desc: "Gestão de restaurantes com controle de mesas, pedidos e cardápio em tempo real.",
      
      project3Title: "Algoritmos de Teoria dos Grafos",
      project3Desc: "Algoritmos avançados de grafos, incluindo TSP, Coloração e buscas (BFS/DFS).",
      
      project4Title: "Gerenciador de Carteira (Clojure)",
      project4Desc: "Backend em Clojure para gestão de investimentos com cotações em tempo real.",
      
      project5Title: "File System CLI",
      project5Desc: "CLI robusta para manipulação de arquivos e operações CRUD usando Java NIO.",
      
      project6Title: "ToDoList",
      project6Desc: "Gerenciador de tarefas com dashboard analítico e upload de arquivos.",

      project7Title: "Otimização de Empacotamento",
      project7Desc: "Solução de otimização para Bin Packing usando Python, Pyomo e solver HiGHS.",

      project10Title: "Análise de Complexidade e Algoritmos",
      project10Desc: "Análise assintótica (Big O) de algoritmos clássicos como N-Damas e Mochila.",

      project8Title: "Índice Remissivo",
      project8Desc: "Indexação eficiente de textos usando estruturas de dados como Árvores e Hashmaps.",

      project9Title: "Frogger Game Remaster",
      project9Desc: "Remaster do clássico Frogger em Java (Swing/AWT) com foco em POO.",

      project11Title: "Calculadora Lógica Proposicional",
      project11Desc: "Calculadora que avalia fórmulas lógicas e gera tabelas verdade completas.",

      project12Title: "Sistema de Gestão de Estacionamento",
      project12Desc: "Sistema de console para gestão de entrada e saída de veículos.",

      project13Title: "Biblioteca de Álgebra Linear",
      project13Desc: "Biblioteca matemática para manipulação e operações de matrizes e vetores.",
      
      demo: "Demo",
      code: "Código",
    },

    experience: {
      title: "Experiência Profissional",
      description: "Minha trajetória profissional no desenvolvimento web",
      position: "Cargo / Posição",
      company: "Nome da Empresa",
      period1: "Outubro 2026 - Presente",
      period2: "Março 2026 - Presente",
      period3: "Setembro 2025 - Setembro 2026",
      period4: "2026",
      jobDesc: "Descrição das principais responsabilidades, projetos desenvolvidos e tecnologias utilizadas",
      job1Title: "Desenvolvedor Full Stack Júnior",
      job1Company: "ClickFin",
      job1Desc: "Efetivado após um ano de estágio, desenvolvo funcionalidades de back-end e front-end para a ClickFin, uma solução financeira de emissão de notas fiscais de serviço (NFS-e) e boletos bancários. Desenvolvo e mantenho funções AWS Lambda e objetos no Amazon S3 em arquitetura serverless com Serverless Framework e PostgreSQL. Integro APIs governamentais, como a emissão de NFS-e no padrão nacional (SEFIN), além de serviços bancários e financeiros; implemento regras de negócio, validações, processamento assíncrono e webhooks. Mantenho mais de 100 testes automatizados com 100% de cobertura nas áreas testadas, participo de pipelines de CI/CD com CircleCI e aplico SOLID e Clean Code. No front-end, utilizo React com TypeScript e Vite.",
      job3Title: "Estagiário de Desenvolvimento Full Stack",
      job3Company: "ClickFin",
      job3Desc: "Desenvolvi funcionalidades de back-end e front-end para a ClickFin, uma solução financeira de emissão de notas fiscais e boletos bancários. Desenvolvi e mantive funções AWS Lambda e objetos no Amazon S3 em arquitetura serverless com Serverless Framework e MongoDB. Integrei APIs governamentais, serviços bancários e financeiros, implementando regras de negócio, validações, processamento assíncrono e webhooks. Escrevi testes automatizados com Jest, participei de pipelines de CI/CD com CircleCI e apliquei SOLID e Clean Code.",
      job4Title: "Desenvolvedor Full Stack",
      job4Company: "Freelancer",
      job4Desc: "Desenvolvi uma plataforma web para gestão de autoescola, com painel administrativo para instrutores e administradores. Implementei módulos de alunos, avaliações por aula e um dashboard público para acompanhamento da evolução. Modelei o banco MySQL, as regras de negócio, a autenticação JWT, a proteção de rotas, o tratamento de erros e os relatórios em PDF. Configurei o deploy em produção com frontend e backend separados, variáveis de ambiente e CORS.",
      job2Title: "Bolsa de incentivo à inovação e à pesquisa científica e tecnológica",
      job2Company: "UNIFOR",
      job2Desc: "Desenvolvo soluções para a IAra, assistente virtual de saúde voltada ao acompanhamento de pacientes com diabetes e hipertensão. Construo o painel administrativo para profissionais de saúde, apoiando o monitoramento de mais de 2.000 usuários diabéticos e a expansão da plataforma para mais de 7.000 usuários. Integro 2 APIs médicas externas e serviços de mensageria via webhooks, além de investigar e corrigir problemas de cadastro e payloads de API. Atuo com Python em desenvolvimento, pesquisa e automação e configuro pipelines com Docker para execução e implantação de serviços no OpenShift.",
    },

    contact: {
      title: "Entre em Contato",
      description: "Interessado em trabalhar juntos? Vamos conversar!",
      email: "Email",
      emailAction: "Enviar email",
      phone: "Telefone",
      location: "Localização",
      linkedin: "LinkedIn",
      linkedinAction: "Conectar no LinkedIn",
      linkedinValue: "linkedin.com/in/janylsonfilho",
      github: "GitHub",
      githubAction: "Ver Perfil no GitHub",
      githubValue: "github.com/janylsonfilho",
      emailValue: "janylsonfilho34@hotmail.com",
      phoneValue: "+55 (85) 98955-1746",
      whatsapp: "WhatsApp",
      whatsappValue: "Conversar no WhatsApp",
      locationValue: "Fortaleza, Ceará",
      formName: "Nome",
      formNamePlaceholder: "Seu nome completo",
      formEmail: "Email",
      formEmailPlaceholder: "seu@email.com",
      formMessage: "Mensagem",
      formMessagePlaceholder: "Como posso ajudar você?",
      send: "Enviar Mensagem",
    },

    footer: {
      rights: "Todos os direitos reservados.",
      builtWith: "Desenvolvido por Janylson Filho",
      roleText: "Janylson Filho — Desenvolvedor Web Full Stack",
      slogan: "Construindo aplicações web escaláveis e modernas.",
      backToTop: "Voltar ao topo"
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    portfolio: "Janylson Filho",

    hero: {
      role: "Full Stack Developer",
      title: "Full Stack",
      titleHighlight: "Developer",
      description: "Creating modern and efficient web experiences with the best technologies on the market",
      viewProjects: "View Projects",
      getInTouch: "Get In Touch",
    },

    about: {
      title: "About Me",
      paragraph1:
        "I'm Janylson Filho — a Junior Full Stack Developer and Computer Science student. My work emphasizes scalable architecture, API design (REST), relational data modeling and test-driven practices.",
      paragraph2:
        "On the backend I use TypeScript/Node (Express or Spring Boot where relevant), Zod for validation, JWT for authentication, Jest for testing, and AWS integrations for processing routines. On the frontend I use React and Next.js to build performant and accessible interfaces.",
      experienceTitle: "Experience",
      experienceContent: "Years of experience in web development",
      projectsTitle: "Projects",
      projectsContent: "Complete projects delivered",
      resumeTitle: "Resume",
      resumeContent: "Download the English version of my resume.",
      resumeAction: "Download resume",
    },

    skills: {
      title: "Skills & Technologies",
      description: "Main technologies and tools I use in project development",
      frontend: "Frontend",
      languages: "Languages",
      backend: "Backend",
      databases: "Databases",
      devops: "Cloud & DevOps",
      practices: "Practices & Methodologies",
    },

    projects: {
      title: "Featured Projects",
      description: "A collection of Full Stack applications, Back-end systems, and Complex Algorithms",
      
      // Optimized Descriptions (Short)
      project1Title: "UniQuadras",
      project1Desc: "Sports court booking system with notifications and admin dashboard.",
      
      project2Title: "Digital Command",
      project2Desc: "Restaurant management with real-time table, order, and menu control.",
      
      project3Title: "Graph Theory Algorithms",
      project3Desc: "Advanced graph algorithms including TSP, Coloring, and optimized traversals.",
      
      project4Title: "Stock Portfolio (Clojure)",
      project4Desc: "Clojure backend for investment management with real-time stock quotes.",
      
      project5Title: "File System CLI",
      project5Desc: "Robust CLI for file manipulation and CRUD operations using Java NIO.",
      
      project6Title: "ToDoList",
      project6Desc: "Task manager with analytical dashboard and file upload features.",

      project7Title: "Bin Packing Optimization",
      project7Desc: "Optimization solution for Bin Packing using Python, Pyomo, and HiGHS solver.",

      project10Title: "Algorithm Complexity Analysis",
      project10Desc: "Asymptotic analysis (Big O) of classic algorithms like N-Queens and Knapsack.",

      project8Title: "Remissive Index",
      project8Desc: "Efficient text indexing using data structures like Trees and Hashmaps.",

      project9Title: "Frogger Game Remaster",
      project9Desc: "Remaster of the classic Frogger in Java (Swing/AWT) focused on OOP.",

      project11Title: "Propositional Logic Calculator",
      project11Desc: "Calculator that evaluates logical formulas and generates complete truth tables.",

      project12Title: "Parking Management System",
      project12Desc: "Console-based system for managing vehicle entry and exit.",

      project13Title: "Linear Algebra Library",
      project13Desc: "Mathematical library for matrix and vector manipulation and operations.",
      
      demo: "Demo",
      code: "Code",
    },

    experience: {
      title: "Professional Experience",
      description: "My professional journey in web development",
      position: "Position / Role",
      company: "Company Name",
      period1: "October 2026 - Present",
      period2: "March 2026 - Present",
      period3: "September 2025 - September 2026",
      period4: "2026",
      jobDesc: "Description of main responsibilities, projects developed and technologies used",
      job1Title: "Junior Full Stack Developer",
      job1Company: "ClickFin",
      job1Desc: "Hired full-time after a one-year internship, I build back-end and front-end features for ClickFin, a financial solution for issuing service invoices (NFS-e) and bank slips. I develop and maintain AWS Lambda functions and Amazon S3 objects in a serverless architecture with the Serverless Framework and PostgreSQL. I integrate government APIs, such as NFS-e issuance under Brazil's national standard (SEFIN), as well as banking and financial services, implementing business rules, validations, asynchronous processing and webhooks. I maintain 100+ automated tests with 100% coverage in the tested areas, take part in CI/CD pipelines with CircleCI and apply SOLID and Clean Code. On the front-end I use React with TypeScript and Vite.",
      job3Title: "Full Stack Development Intern",
      job3Company: "ClickFin",
      job3Desc: "Built back-end and front-end features for ClickFin, a financial solution for issuing service invoices and bank slips. Developed and maintained AWS Lambda functions and Amazon S3 objects in a serverless architecture with the Serverless Framework and MongoDB. Integrated government APIs, banking and financial services, implementing business rules, validations, asynchronous processing and webhooks. Wrote automated tests with Jest, took part in CI/CD pipelines with CircleCI and applied SOLID and Clean Code.",
      job4Title: "Full Stack Developer",
      job4Company: "Freelancer",
      job4Desc: "Built a web platform for driving school management, with an admin panel for instructors and administrators. Implemented student modules, per-lesson evaluations and a public dashboard to track progress. Designed the MySQL database, business rules, JWT authentication, route protection, error handling and PDF reports. Set up the production deploy with separate frontend and backend, environment variables and CORS.",
      job2Title: "Innovation and Scientific and Technological Research Scholarship",
      job2Company: "UNIFOR",
      job2Desc: "I build solutions for IAra, a virtual health assistant focused on following up patients with diabetes and hypertension. I develop the admin panel for healthcare professionals, supporting the monitoring of 2,000+ diabetic users and the platform's expansion to 7,000+ users. I integrate 2 external medical APIs and messaging services via webhooks, and investigate and fix registration and API payload issues. I work with Python for development, research and automation, and set up Docker pipelines to run and deploy services on OpenShift.",
    },

    contact: {
      title: "Get In Touch",
      description: "Interested in working together? Let's talk!",
      email: "Email",
      emailAction: "Send email",
      phone: "Phone",
      location: "Location",
      linkedin: "LinkedIn",
      linkedinAction: "Connect on LinkedIn",
      linkedinValue: "linkedin.com/in/janylsonfilho",
      github: "GitHub",
      githubAction: "View GitHub Profile",
      githubValue: "github.com/janylsonfilho",
      emailValue: "janylsonfilho34@hotmail.com",
      phoneValue: "+55 (85) 98955-1746",
      whatsapp: "WhatsApp",
      whatsappValue: "Chat on WhatsApp",
      locationValue: "Fortaleza, Ceará",
      formName: "Name",
      formNamePlaceholder: "Your full name",
      formEmail: "Email",
      formEmailPlaceholder: "your@email.com",
      formMessage: "Message",
      formMessagePlaceholder: "How can I help you?",
      send: "Send Message",
    },

    footer: {
      rights: "All rights reserved.",
      builtWith: "Developed by Janylson Filho",
      roleText: "Janylson Filho — Full Stack Web Developer",
      slogan: "Building scalable and modern web applications.",
      backToTop: "Back to top"
    },
  },
} as const

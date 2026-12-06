window.EYKARD_DEFAULT_IMAGE = "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80";

window.EYKARD_MOCK_NEWS = [
  {
    article_id: "eyk-001",
    category: "technology",
    source_name: "Eykard Tech Review",
    pubDate: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    image_url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    link: "https://dotnet.microsoft.com/",
    title: {
      es: ".NET 10 y MAUI impulsan aplicaciones móviles nativas con compilación ultrarrápida",
      en: ".NET 10 and MAUI power native mobile apps with ultra-fast compilation",
      fr: ".NET 10 et MAUI propulsent les applications mobiles natives"
    },
    description: {
      es: "Optimización de memoria y renderizado XAML para sistemas multiplataforma con C# y Azure.",
      en: "Memory optimization and XAML rendering for cross-platform systems with C# and Azure.",
      fr: "Optimisation de la mémoire et du rendu XAML pour les systèmes multiplateformes."
    },
    content: {
      es: [
        "El desarrollo multiplataforma da un salto importante con las mejoras de rendimiento en .NET MAUI y C#.",
        "La integración con SQL Server y Entity Framework Core permite sincronizar datos en la nube con fluidez."
      ],
      en: [
        "Cross-platform development takes a major leap with performance upgrades in .NET MAUI and C#.",
        "Integration with SQL Server and Entity Framework Core enables smooth cloud synchronization."
      ],
      fr: [
        "Le développement multiplateforme progresse avec les améliorations de .NET MAUI et C#.",
        "L'intégration avec SQL Server et Entity Framework Core facilite la synchronisation cloud."
      ]
    }
  },
  {
    article_id: "eyk-002",
    category: "science",
    source_name: "AI & Data Journal",
    pubDate: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    image_url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    link: "https://azure.microsoft.com/",
    title: {
      es: "Agentes autónomos de Inteligencia Artificial optimizan consultas SQL en tiempo real",
      en: "Autonomous AI agents optimize SQL queries in real time",
      fr: "Les agents autonomes d'IA optimisent les requêtes SQL en temps réel"
    },
    description: {
      es: "Modelos analíticos detectan cuellos de botella y proponen índices eficientes en bases de datos.",
      en: "Analytical models detect bottlenecks and suggest efficient database indexes.",
      fr: "Les modèles analytiques détectent les goulots d'étranglement et suggèrent des index."
    },
    content: {
      es: [
        "La administración de bases de datos incorpora asistentes capaces de analizar planes de ejecución al instante.",
        "Esto ayuda a reducir tiempos de respuesta y consumo de recursos en entornos de producción."
      ],
      en: [
        "Database administration now includes assistants capable of analyzing execution plans instantly.",
        "This helps reduce response times and resource usage in production environments."
      ],
      fr: [
        "L'administration des bases de données intègre des assistants analysant les requêtes instantanément.",
        "Cela réduit les temps de réponse et la consommation de ressources."
      ]
    }
  },
  {
    article_id: "eyk-003",
    category: "business",
    source_name: "Caribe Económico & Tech",
    pubDate: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    image_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    link: "https://www.worldbank.org/",
    title: {
      es: "Inversión tecnológica en el Caribe impulsa centros de datos y talento digital",
      en: "Tech investment in the Caribbean boosts data centers and digital talent",
      fr: "Les investissements technologiques dans les Caraïbes stimulent le numérique"
    },
    description: {
      es: "Crecimiento en conectividad, servicios digitales y formación universitaria en ingeniería.",
      en: "Growth in connectivity, digital services, and university engineering training.",
      fr: "Croissance de la connectivité, des services numériques et de la formation."
    },
    content: {
      es: [
        "El sector tecnológico regional continúa expandiéndose con mayor infraestructura de red y capacitación.",
        "Las empresas demandan perfiles sólidos en desarrollo de software, nube y gestión de datos."
      ],
      en: [
        "The regional tech sector continues expanding with stronger network infrastructure and training.",
        "Companies seek strong profiles in software development, cloud, and data management."
      ],
      fr: [
        "Le secteur technologique régional se développe avec de meilleures infrastructures.",
        "Les entreprises recherchent des profils solides en développement et cloud."
      ]
    }
  },
  {
    article_id: "eyk-004",
    category: "sports",
    source_name: "Deportes & Analítica",
    pubDate: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    image_url: "https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=1200&q=80",
    link: "https://www.mlb.com/",
    title: {
      es: "Analítica deportiva y estadísticas en vivo transforman la cobertura del béisbol",
      en: "Sports analytics and live stats transform baseball coverage",
      fr: "L'analytique sportive et les stats en direct transforment le baseball"
    },
    description: {
      es: "Datos de rendimiento y métricas en tiempo real acompañan cada jugada de la temporada.",
      en: "Performance data and real-time metrics accompany every play of the season.",
      fr: "Les données de performance et métriques en direct accompagnent chaque match."
    },
    content: {
      es: [
        "La analítica deportiva permite estudiar trayectorias, velocidades y rendimiento de los jugadores.",
        "Aficionados y analistas siguen cada encuentro con información estadística más detallada."
      ],
      en: [
        "Sports analytics makes it possible to study trajectories, speeds, and player performance.",
        "Fans and analysts follow every game with more detailed statistical insights."
      ],
      fr: [
        "L'analytique sportive permet d'étudier les performances des joueurs.",
        "Les supporters suivent chaque rencontre avec des statistiques détaillées."
      ]
    }
  }
];

(function expandMockCatalog() {
  const base = [...window.EYKARD_MOCK_NEWS];
  const extraCategories = ["world", "health", "entertainment", "technology", "business", "science", "sports", "top"];
  const extraImages = [
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80"
  ];

  for (let i = base.length; i < 16; i++) {
    const template = base[i % base.length];
    const cat = extraCategories[i % extraCategories.length];
    const img = extraImages[i % extraImages.length];
    window.EYKARD_MOCK_NEWS.push({
      ...template,
      article_id: `eyk-gen-${i + 1}`,
      category: cat,
      image_url: img,
      pubDate: new Date(Date.now() - (i + 1) * 45 * 60 * 1000).toISOString(),
      title: {
        es: `[Edición #${i + 1}] ${template.title.es}`,
        en: `[Edition #${i + 1}] ${template.title.en}`,
        fr: `[Édition #${i + 1}] ${template.title.fr}`
      }
    });
  }
})();
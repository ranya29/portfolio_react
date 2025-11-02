export const portfolioData = {
  name: "RANYA MATHLOUTHI",
  title: "Business Intelligence Student",
  subtitle: "Full Stack Developer & Data Analyst",
  description: "I am a third-year student specialized in Business Intelligence, passionate about software development, artificial intelligence, and data-driven solutions. I enjoy learning, building innovative applications, and continuously improving my knowledge. My goal is to grow as a developer and BI professional, while contributing to impactful projects.",
  email: "mathlouhhiranya@gmail.com",
  phone: "+216 27 411 279",
  linkedin: "https://www.linkedin.com/in/ranya-mathlouthi/",
  location: "Ariana, Tunisia",
  
  experience: {
    company: "Attijari Bank",
    role: "Stagiaire Assistante",
    period: "Juillet 2024",
    location: "Bardo, Tunisie",
    tasks: [
      "Accueil et orientation des clients en agence",
      "Suivi et traitement des opérations bancaires quotidiennes",
      "Organisation et digitalisation des dossiers clients",
      "Analyse de données clients pour optimiser le reporting et le suivi des KPI"
    ]
  },

  education: [
    {
      school: "Institut Supérieur de Gestion de Bizerte",
      degree: "Licence en Informatique de Gestion",
      period: "2023 - 2026",
      status: "En cours"
    },
    {
      school: "Lycée Sidi Thbet",
      degree: "Baccalauréat Informatique",
      period: "2019 - 2023",
      status: "Obtenu"
    }
  ],

  skills: {
    languages: ["SQL", "PL/SQL", "Python", "Java", "HTML/CSS", "JavaScript"],
    tools: ["Power BI", "Excel Avancé", "Angular", "Node.js"],
    databases: ["MySQL", "Oracle", "ETL", "Data Warehousing"],
    other: ["Gestion de Projet Agile", "Data Visualization", "Dashboards"]
  },

  languages: [
    { name: "Arabe", level: "Langue maternelle" },
    { name: "Français", level: "Courant" },
    { name: "Anglais", level: "Intermédiaire" }
  ],

  awards: [
    { title: "Angular Basics", org: "SoloLearn", date: "Octobre 2025" },
    { title: "Basics of Microsoft Power BI", org: "UniAthena", date: "2025" }
  ],
  
  projects: [
    {
      id: 1,
      title: "Portfolio Personnel",
      category: "Web Development",
      description: "Développement d'un site portfolio personnel.",
      fullDescription: "Création d'un site web interactif pour présenter mes projets et compétences. Interface responsive avec composants dynamiques et formulaire de contact.",
      technologies: ["Angular", "TypeScript", "CSS"],
      image: require('../assets/portfolio.png')
    },
    {
      id: 2,
      title: "Projet Académique",
      category: "Desktop Application",
      description: "Application de gestion des tâches, en Java.",
      fullDescription: "Développement d'une application CRUD avec interface Swing et base MySQL. Objectif : simplifier la gestion et le suivi des contacts.",
      technologies: ["Java", "MySQL", "Swing"],
      image: require('../assets/gestion-contacts.png')
    },
    {
      id: 3,
      title: "Jasmin's Restaurant",
      category: "Web Application",
      description: "Application web pour restaurant.",
      fullDescription: "Développement d'une application web responsive pour la gestion des commandes et réservations. Base de données MySQL intégrée pour clients et plats.",
      technologies: ["HTML", "CSS", "Java", "PHP", "MySQL"],
      image: require('../assets/restaurant.png')
    },
    {
      id: 4,
      title: "Analyse de Données Titanic",
      category: "Data Science",
      description: "Analyse et modélisation des données du Titanic.",
      fullDescription: "Préparation et analyse du dataset Titanic. Application de modèles de classification (SVM, KNN, arbre de décision).",
      technologies: ["Python", "Scikit-learn", "Pandas"],
      image: require('../assets/titanic.png')
    },
    {
      id: 5,
      title: "Site Immobilier",
      category: "Web Design",
      description: "Site web immobilier avec Grid Layout.",
      fullDescription: "Site web immobilier avec mise en page Grid CSS et sections dynamiques.",
      technologies: ["HTML", "CSS Grid", "JavaScript"],
      image: require('../assets/immobilier.png')
    }
  ]
};
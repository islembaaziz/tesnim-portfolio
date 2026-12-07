import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "performance-financiere",
    title: "Analyse et prévision de la performance financière des entreprises",
    category: "Business Intelligence · Analyse financière",
    date: "Mai 2026",
    context: "Projet intégré — Master 1 Business Analytics",
    grade: "16/20",
    description: "Conception d'une solution décisionnelle associant structuration de données financières, tableaux de bord Power BI et analyse prédictive.",
    technologies: ["Power BI", "Python", "SSIS", "SSMS", "Keras"],
    featured: true,
    coverImage: "/images/projects/performance-financiere/09-bilan-comptable.png",
  },
  {
    slug: "prevision-series-temporelles",
    title: "Analyse et prévision de séries temporelles",
    category: "Analyse prédictive",
    date: "Mars 2026",
    description: "Exploration de séries temporelles, analyse de la stationnarité et de la saisonnalité, puis comparaison de modèles statistiques de prévision.",
    technologies: ["Python", "Pandas", "NumPy", "Statsmodels", "Matplotlib"],
    coverImage: "/images/projects/series-temporelles/06-prevision-arima.png",
  },
  {
    slug: "dashboard-engagement",
    title: "Tableau de bord de suivi de l'engagement",
    category: "Data Visualization · Développement web",
    date: "Février – juin 2025",
    context: "Stage PFE de licence — Boomsnap",
    description: "Développement d'un tableau de bord interactif permettant de suivre les vues, les interactions et les taux d'engagement.",
    technologies: ["React", "Chart.js", "Node.js", "MongoDB", "Tailwind CSS"],
    coverImage: "/images/projects/boomsnap/dashboard-administration.png",
  },
];

export const featuredProject = projects[0];

export type DashboardCategory = "Bilan et rentabilité" | "Équilibre financier" | "Analyse boursière";

export type DashboardScreenshot = {
  src: string;
  title: string;
  category: DashboardCategory;
  caption: string;
  alt: string;
};

export const dashboardScreenshots: DashboardScreenshot[] = [
  { src: "/images/projects/performance-financiere/09-bilan-comptable.png", title: "Bilan comptable", category: "Bilan et rentabilité", caption: "Vue consacrée au bilan comptable et à la structure des actifs, passifs et capitaux propres.", alt: "Capture Power BI du bilan comptable avec indicateurs financiers et graphiques de structure" },
  { src: "/images/projects/performance-financiere/08-chiffre-affaires-resultat-net.png", title: "Chiffre d'affaires et résultat net", category: "Bilan et rentabilité", caption: "Évolution du chiffre d'affaires et du résultat net par entreprise.", alt: "Capture Power BI montrant l'évolution du chiffre d'affaires et du résultat net" },
  { src: "/images/projects/performance-financiere/07-rendement.png", title: "Rendement annuel et cumulé", category: "Analyse boursière", caption: "Indicateurs de rendement annuel moyen et de rendement cumulé sur dix ans.", alt: "Capture Power BI présentant le rendement annuel et le rendement cumulé" },
  { src: "/images/projects/performance-financiere/01-equilibre-financier.png", title: "FRNG, BFR et trésorerie nette", category: "Équilibre financier", caption: "Évolution et comparaison du FRNG, du BFR et de la trésorerie nette.", alt: "Capture Power BI présentant l'évolution du FRNG, du BFR et de la trésorerie nette" },
  { src: "/images/projects/performance-financiere/06-liquidite.png", title: "Ratios de liquidité", category: "Équilibre financier", caption: "Analyse de la liquidité générale, réduite et immédiate.", alt: "Capture Power BI présentant les ratios de liquidité" },
  { src: "/images/projects/performance-financiere/05-endettement-solvabilite.png", title: "Endettement et solvabilité", category: "Équilibre financier", caption: "Comparaison des ratios d'endettement et de solvabilité générale.", alt: "Capture Power BI présentant les ratios d'endettement et de solvabilité" },
  { src: "/images/projects/performance-financiere/02-ratios-activite.png", title: "Ratios d'activité", category: "Équilibre financier", caption: "Évolution de la rotation des actifs, de la rotation des stocks et du délai clients.", alt: "Capture Power BI présentant les ratios d'activité" },
  { src: "/images/projects/performance-financiere/03-risque-drawdown.png", title: "Risque et maximum drawdown", category: "Analyse boursière", caption: "Visualisation de la volatilité approximative et du maximum drawdown.", alt: "Capture Power BI présentant la volatilité approximative et le maximum drawdown" },
  { src: "/images/projects/performance-financiere/04-volume-echange.png", title: "Volume et nombre d'échanges", category: "Analyse boursière", caption: "Évolution du volume échangé et du nombre d'échanges annuel.", alt: "Capture Power BI présentant le volume échangé et le nombre d'échanges annuel" },
];

export const dashboardCategories: DashboardCategory[] = ["Bilan et rentabilité", "Équilibre financier", "Analyse boursière"];

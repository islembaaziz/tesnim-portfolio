import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { DashboardGallery } from "@/components/dashboard-gallery";
import { TimeSeriesGallery } from "@/components/time-series-gallery";
import { BoomSnapGallery } from "@/components/boomsnap-gallery";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Projet introuvable | Tesnim Ben Khemis" };
  return { title: `${project.title} | Tesnim Ben Khemis`, description: project.description, openGraph: { title: project.title, description: project.description, type: "article" } };
}

function ArchitectureFlow() {
  return <div className="not-prose grid gap-2 sm:grid-cols-5"><div className="rounded-xl border border-slate-200 bg-white p-4 text-center text-xs font-bold text-slate-700"><span className="mb-2 block text-blue-600">01</span>Rapports financiers</div><div className="rounded-xl border border-slate-200 bg-white p-4 text-center text-xs font-bold text-slate-700"><span className="mb-2 block text-blue-600">02</span>Extraction Python</div><div className="rounded-xl border border-slate-200 bg-white p-4 text-center text-xs font-bold text-slate-700"><span className="mb-2 block text-blue-600">03</span>Préparation et ETL</div><div className="rounded-xl border border-slate-200 bg-white p-4 text-center text-xs font-bold text-slate-700"><span className="mb-2 block text-blue-600">04</span>Data Warehouse</div><div className="rounded-xl border border-slate-200 bg-white p-4 text-center text-xs font-bold text-slate-700"><span className="mb-2 block text-blue-600">05</span>Modèle Power BI</div></div>;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const financial = slug === "performance-financiere";
  const boomsnap = slug === "dashboard-engagement";
  const creditAnalysis = slug === "analyse-credit-power-bi";

  return <main id="contenu">
    <section className="container-wide max-w-5xl py-16">
      <Link href="/projets" className="focus-ring inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600"><ArrowLeft size={16} /> Retour aux projets</Link>
      <p className="eyebrow mt-14">{project.category}</p>
      <h1 className="mt-5 max-w-4xl font-display text-5xl font-bold leading-tight sm:text-6xl">{project.title}</h1>
      <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-500"><span>{project.context ?? "Étude de cas"}</span><span>·</span><span>{project.date}</span>{project.grade && <><span>·</span><span>Note : {project.grade}</span></>}</div>
      <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="relative aspect-[16/9] bg-slate-100"><Image src={project.coverImage!} alt={`${project.label} — ${project.title}`} fill sizes="(max-width: 1024px) 100vw, 900px" className={`object-contain ${boomsnap ? "bg-[#111]" : ""}`} priority /></div><div className="border-t border-slate-200 p-5"><p className="text-sm font-semibold text-slate-600">{project.label}</p><p className="mt-1 text-xs text-slate-500">Une vue représentative du projet, à explorer avec les autres visualisations ci-dessous.</p></div></div>
    </section>

    <section className="container-wide grid max-w-5xl gap-12 pb-24 lg:grid-cols-[1fr_280px]">
      <article className="prose prose-slate max-w-none">
        <h2>Contexte et problématique</h2>
        <p>{financial ? "Les informations financières peuvent être distribuées entre plusieurs documents et sources, ce qui rend la comparaison et l'analyse difficiles. Le projet vise à structurer ces données et à rendre la performance financière plus lisible grâce à une solution décisionnelle centralisée." : boomsnap ? "Dans le cadre du stage PFE de licence chez Boomsnap, le projet répond au besoin de regrouper les informations d'une plateforme événementielle et d'en faciliter la consultation depuis une interface d'administration." : creditAnalysis ? "Ce projet exploite des données relatives aux demandes de crédit bancaire afin d'étudier les profils des clients selon plusieurs critères et de rendre les informations utiles à la décision plus lisibles." : "Le projet porte sur l'analyse de l'évolution du prix du pétrole Brent afin de mieux comprendre les tendances, la saisonnalité et les conditions nécessaires à une démarche de prévision des séries temporelles."}</p>

        <h2>Objectifs</h2>
        <ul>{(financial ? ["Collecter et structurer les données financières.", "Centraliser les informations dans un environnement analytique.", "Suivre les principaux indicateurs financiers.", "Comparer les performances des entreprises.", "Explorer les tendances et les possibilités de prévision."] : boomsnap ? ["Centraliser les indicateurs d'engagement.", "Développer des visualisations interactives.", "Faciliter la consultation des statistiques.", "Améliorer la lisibilité des informations.", "Faciliter l'administration de la plateforme événementielle."] : creditAnalysis ? ["Analyser les demandes de crédit bancaire.", "Visualiser les montants de crédit et les profils clients.", "Comparer les données selon l'ancienneté et la catégorie professionnelle.", "Suivre les signalements bancaires et les raisons associées.", "Examiner le ratio dette/revenu pour repérer les profils à risque."] : ["Analyser l'historique du prix du Brent.", "Explorer les tendances et la saisonnalité.", "Étudier la stationnarité de la série.", "Comparer des modèles de prévision."]).map((item) => <li key={item}>{item}</li>)}</ul>

        {financial && <>
          <h2>Préparation et structuration des données</h2>
          <p>La démarche s'appuie sur la collecte par web scraping avec Python, le nettoyage et la transformation des données, puis leur chargement dans un entrepôt via un processus ETL. Les indicateurs sont ensuite préparés pour l'analyse dans Power BI.</p>
          <h2>Architecture décisionnelle</h2>
          <ArchitectureFlow />
          <p className="text-sm italic">Cette représentation présente le cheminement décisionnel général : sources, préparation, structuration et restitution des données.</p>
          <h2>Conception des tableaux de bord</h2>
          <p>Les vues du rapport organisent la lecture autour du bilan et de la rentabilité, de l'équilibre financier et de l'analyse boursière. Les filtres permettent de comparer les entreprises et les périodes selon les besoins de lecture.</p>
          <DashboardGallery />
          <h2>Indicateurs et analyses</h2>
          <div className="not-prose grid gap-3 sm:grid-cols-2">{["Rentabilité : résultat net, ROA, ROE et marge nette.", "Équilibre financier : BFR, FRNG et trésorerie nette.", "Liquidité : ratios générale, réduite et immédiate.", "Endettement : endettement global et solvabilité générale.", "Activité : rotation des actifs, des stocks et délai clients.", "Analyse boursière : rendement, risque, drawdown et volume échangé."].map((item) => <div className="rounded-xl bg-slate-100 p-4 text-sm font-semibold text-slate-700" key={item}>{item}</div>)}</div>
          <h2>Analyse prédictive</h2>
          <p>Le projet intègre une démarche de modélisation prédictive avec Keras, associée à des métriques d'évaluation telles que le RMSE et le MAPE.</p>
          <h2>Contribution personnelle</h2>
          <p>La contribution s'inscrit dans la préparation des données, la construction de restitutions lisibles et l'exploration d'une démarche de modélisation prédictive, en cohérence avec les objectifs du projet intégré.</p>
          <h2>Applications possibles aux données énergétiques</h2>
          <p>Les mêmes principes peuvent être transposés à la centralisation de résultats de simulation, à la comparaison de scénarios, au suivi d'indicateurs énergétiques et à l'analyse de projections.</p>
        </>}

        {boomsnap && <>
          <h2>Développement de l'interface</h2>
          <p>Le tableau de bord rassemble les éléments essentiels de l'administration des événements, tandis qu'une page de statistiques rend les tendances d'engagement plus faciles à consulter.</p>
          <BoomSnapGallery />
          <h2>Indicateurs suivis</h2>
          <p>Les vues présentent notamment les vues, les mentions J'aime, les commentaires, les utilisateurs actifs, les nouveaux utilisateurs et la distribution des contenus.</p>
          <h2>Technologies utilisées</h2>
          <p>{project.technologies.join(" · ")}</p>
          <h2>Contribution à la lisibilité des données</h2>
          <p>Le projet illustre une approche orientée usage : regrouper les informations clés, faciliter la lecture des tendances et rendre les actions d'administration accessibles depuis une même interface.</p>
        </>}

        {creditAnalysis && <>
          <h2>Préparation des données et conception du modèle</h2>
          <p>Le projet met en pratique la préparation des données dans Power Query, la création de mesures avec DAX et l'organisation d'un modèle permettant de filtrer les demandes de crédit selon les dimensions utiles à l'analyse.</p>
          <h2>Tableau de bord décisionnel</h2>
          <p>Le tableau de bord rassemble les informations clients et les indicateurs de crédit dans une interface interactive. Les vues permettent notamment de consulter le nombre total de clients, les mauvais profils, les catégories professionnelles et les raisons associées aux dossiers.</p>
          <div className="not-prose grid gap-5">
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><Image src="/images/projects/analyse-credit/dashboard-credit.png" alt="Tableau de bord Power BI d'analyse des demandes de crédit bancaire" width={1249} height={702} className="h-auto w-full" /><figcaption className="border-t border-slate-200 p-4 text-sm text-slate-500">Vue principale du tableau de bord d'analyse des demandes de crédit.</figcaption></figure>
            <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><Image src="/images/projects/analyse-credit/carte-credit.png" alt="Carte Power BI du montant total des prêts par État et catégorie professionnelle" width={1021} height={700} className="h-auto w-full" /><figcaption className="border-t border-slate-200 p-4 text-sm text-slate-500">Répartition géographique du montant total des prêts par État et catégorie professionnelle.</figcaption></figure>
          </div>
          <h2>Indicateurs analysés</h2>
          <div className="not-prose grid gap-3 sm:grid-cols-2">{["Montant du crédit demandé", "Ancienneté du client", "Signalements bancaires", "Statut du crédit", "Ratio dette/revenu", "Raisons associées aux profils"].map((item) => <div className="rounded-xl bg-slate-100 p-4 text-sm font-semibold text-slate-700" key={item}>{item}</div>)}</div>
          <h2>Compétences mobilisées</h2>
          <p>{project.technologies.join(" · ")}</p>
        </>}

        {!financial && !boomsnap && !creditAnalysis && <>
          <h2>Analyse historique du prix du Brent</h2>
          <p>L'exploration commence par l'observation de l'évolution du prix mensuel, de ses variations et des périodes de hausse ou de baisse visibles dans la série.</p>
          <h2>Exploration des tendances et de la saisonnalité</h2>
          <p>La décomposition saisonnière aide à distinguer la tendance, la saisonnalité et les résidus avant la modélisation.</p>
          <h2>Étude de la stationnarité et test ADF</h2>
          <p>La série différenciée et le test Augmented Dickey-Fuller permettent d'étudier les conditions nécessaires à l'utilisation de modèles statistiques de prévision.</p>
          <h2>Transformation et modélisation</h2>
          <p>Les modèles ARMA, ARIMA et SARIMA sont comparés dans une démarche de prévision des séries temporelles. Les visualisations permettent de suivre les résultats disponibles dans l'étude.</p>
          <TimeSeriesGallery />
          <h2>Évaluation des prévisions</h2>
          <p>Les métriques MAE et RMSE constituent des repères pour comparer les erreurs de prévision. Les valeurs affichées sont conservées dans les visualisations du projet lorsqu'elles sont disponibles.</p>
          <h2>Apprentissages</h2>
          <p>Cette démarche renforce la compréhension des séries temporelles, de la stationnarité et de la restitution des résultats. Elle peut contribuer à l'analyse de marchés énergétiques sans constituer une expérience de simulation thermique.</p>
        </>}
      </article>
      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-28"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Technologies</p><div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((item) => <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600" key={item}>{item}</span>)}</div></aside>
    </section>
  </main>;
}

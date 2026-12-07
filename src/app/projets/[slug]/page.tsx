import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { DashboardGallery } from "@/components/dashboard-gallery";
import { TimeSeriesGallery } from "@/components/time-series-gallery";
import { BoomSnapGallery } from "@/components/boomsnap-gallery";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const financial = slug === "performance-financiere";
  const boomsnap = slug === "dashboard-engagement";

  return <main id="contenu">
    <section className="container-wide max-w-5xl py-16">
      <Link href="/projets" className="focus-ring inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600"><ArrowLeft size={16} /> Retour aux projets</Link>
      <p className="eyebrow mt-14">{project.category}</p>
      <h1 className="mt-5 max-w-4xl font-display text-5xl font-bold leading-tight sm:text-6xl">{project.title}</h1>
      <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-500"><span>{project.context ?? "Étude de cas académique"}</span><span>·</span><span>{project.date}</span>{project.grade && <><span>·</span><span>Note : {project.grade}</span></>}</div>
      {financial ? <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="relative aspect-[16/9]"><Image src="/images/projects/performance-financiere/09-bilan-comptable.png" alt="Capture Power BI du bilan comptable" fill sizes="(max-width: 1024px) 100vw, 900px" className="object-cover object-left" priority /></div><div className="border-t border-slate-200 p-5"><p className="text-sm font-semibold text-slate-600">Rapport Power BI · capture réelle fournie</p><p className="mt-1 text-xs text-slate-500">Les autres captures sont disponibles dans la galerie de l’étude de cas.</p></div></div> : boomsnap ? <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white"><div className="relative aspect-[16/9]"><Image src="/images/projects/boomsnap/statistiques-engagement.png" alt="Capture des statistiques d'engagement Boomsnap" fill sizes="(max-width: 1024px) 100vw, 900px" className="object-contain bg-[#111]" priority /></div><div className="border-t border-slate-200 p-5"><p className="text-sm font-semibold text-slate-600">Tableau de bord Boomsnap · capture réelle fournie</p><p className="mt-1 text-xs text-slate-500">Les autres vues de l'interface sont disponibles dans la galerie du projet.</p></div></div> : <div className="grid-paper card mt-12 min-h-[320px] p-5 sm:p-10"><div className="flex h-full min-h-[260px] flex-col justify-between rounded-2xl border border-white/80 bg-white/75 p-6 shadow-lg backdrop-blur"><div><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">Aperçu conceptuel</span><p className="mt-5 max-w-md font-display text-3xl font-bold">Documentation du projet</p></div><p className="max-w-lg text-sm leading-6 text-slate-600">Les captures finales pourront être ajoutées dans <code>public/images</code> lorsqu'elles seront approuvées.</p></div></div>}
    </section>
    <section className="container-wide grid max-w-5xl gap-12 pb-24 lg:grid-cols-[1fr_280px]">
      <article className="prose prose-slate max-w-none">
        <h2>Contexte et problématique</h2>
        <p>{financial ? "Les informations financières peuvent être distribuées entre plusieurs documents et sources, ce qui rend la comparaison et l'analyse difficiles. Ce projet vise à structurer ces données et à rendre la performance financière plus lisible grâce à une solution décisionnelle centralisée." : project.description}</p>
        <h2>Objectifs</h2>
        <ul>{(financial ? ["Collecter et structurer les données financières.", "Centraliser les informations dans un environnement analytique.", "Suivre les principaux indicateurs financiers.", "Comparer les performances des entreprises.", "Explorer les tendances et les possibilités de prévision."] : ["Explorer et nettoyer les données disponibles.", "Structurer une démarche d'analyse reproductible.", "Comparer les approches et documenter les apprentissages."]).map((item) => <li key={item}>{item}</li>)}</ul>
        {financial && <>
          <h2>Architecture de la solution</h2>
          <div className="not-prose grid gap-2 sm:grid-cols-5">{["Rapports financiers", "Extraction Python", "Préparation & ETL", "Data Warehouse", "Modèle Power BI"].map((item, index) => <div className="rounded-xl border border-slate-200 bg-white p-4 text-center text-xs font-bold text-slate-700" key={item}><span className="mb-2 block text-blue-600">0{index + 1}</span>{item}</div>)}</div>
          <p className="text-sm italic">Représentation simplifiée de l'approche décrite dans le CV et le brief projet, et non une architecture physique extraite.</p>
          <DashboardGallery />
          <h2>Indicateurs analysés</h2>
          <div className="not-prose grid gap-3 sm:grid-cols-2">{["Résultat net · ROA · ROE · Marge nette", "BFR · FRNG · Trésorerie nette", "Liquidité générale · immédiate · réduite", "Endettement global · Solvabilité générale", "Rotation des actifs · stocks · délai clients", "Rendement annuel · volatilité approximative · volume échangé"].map((item) => <div className="rounded-xl bg-slate-100 p-4 text-sm font-semibold text-slate-700" key={item}>{item}</div>)}</div>
          <h2>Analyse prédictive</h2>
          <p>La contribution au projet inclut une démarche de modélisation avec Keras et l'identification de métriques d'évaluation comme RMSE et MAPE. Aucun score, horizon de prévision ou résultat numérique n'est présenté sans asset de preuve.</p>
          <h2>Une démarche transposable à d'autres domaines</h2>
          <p>Ces principes de préparation et de visualisation peuvent s'appliquer à des données énergétiques : centralisation de résultats de simulation, comparaison de scénarios, suivi d'indicateurs et restitution aux équipes métiers. Il s'agit d'applications possibles, non de projets réalisés.</p>
        </>}
        {!financial && boomsnap && <><h2>Contexte et démarche</h2><p>Dans le cadre du stage PFE de licence chez Boomsnap, la mission a porté sur le développement d'un tableau de bord interactif pour suivre les vues, les interactions et les taux d'engagement d'une plateforme événementielle.</p><BoomSnapGallery/><h2>Indicateurs suivis</h2><p>Les captures fournies montrent notamment le suivi des vues, des mentions J'aime, des commentaires, des utilisateurs actifs et de la distribution des contenus. Les valeurs affichées sont celles des captures et ne sont pas présentées comme des résultats généralisables.</p><h2>Technologies utilisées</h2><p>{project.technologies.join(" · ")}</p><h2>Contribution à la lisibilité des données</h2><p>Le projet illustre une approche orientée usage : regrouper les informations clés, faciliter la lecture des tendances et rendre les actions d'administration accessibles depuis une même interface.</p></>}
        {!financial && !boomsnap && <><h2>Contexte et démarche</h2><p>Le projet porte sur l'exploration d'une série temporelle, l'analyse de la tendance et de la saisonnalité, l'étude de la stationnarité, puis la comparaison de modèles ARMA, ARIMA et SARIMA à l'aide de MAE et RMSE.</p><TimeSeriesGallery/><h2>Technologies utilisées</h2><p>{project.technologies.join(" · ")}</p><h2>Apprentissages</h2><p>La démarche met l'accent sur la qualité de préparation, la compréhension des indicateurs et la restitution claire des résultats. Les captures fournies sont présentées comme des éléments du projet ; aucun résultat non visible dans ces captures n'est ajouté.</p></>}
      </article>
      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-28"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Technologies</p><div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((item) => <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600" key={item}>{item}</span>)}</div><div className="mt-7 border-t border-slate-100 pt-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Ressources</p><p className="mt-3 text-sm leading-6 text-slate-500">Les ressources ne sont affichées que lorsqu'un fichier ou lien public autorisé est disponible.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-slate-400">Indisponibles <ExternalLink size={14} /></span></div></aside>
    </section>
  </main>;
}

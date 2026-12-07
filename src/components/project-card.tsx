import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  return <Link href={`/projets/${project.slug}`} className="focus-ring block h-full rounded-[20px]">
    <article className={`card group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-xl ${project.featured ? "md:flex-row" : ""}`}>
      <div className={`relative min-h-[220px] overflow-hidden bg-slate-100 ${project.featured ? "md:min-h-[340px] md:w-5/12" : "grid-paper"}`}>
        {project.coverImage ? <Image src={project.coverImage} alt="Capture du rapport Power BI du projet" fill sizes="(max-width: 768px) 100vw, 480px" className="object-cover object-left" /> : <div className="absolute inset-0 grid place-items-center p-8"><div className="w-full rounded-xl border border-white/90 bg-white/80 p-4 shadow-lg backdrop-blur"><div className="mb-4 h-2 w-1/3 rounded bg-blue-600" /><div className="grid grid-cols-3 gap-2"><span className="h-16 rounded bg-blue-50" /><span className="h-16 rounded bg-teal-50" /><span className="h-16 rounded bg-slate-100" /></div><div className="mt-3 h-2 w-2/3 rounded bg-slate-200" /></div></div>}
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">{project.coverImage ? "Capture Power BI" : "Aperçu conceptuel"}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3 text-xs text-slate-400"><span className="font-bold text-blue-600">{project.category}</span><span>{project.date}</span></div>
        <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-slate-900">{project.title}</h3>
        {project.context && <p className="mt-3 text-sm font-semibold text-slate-500">{project.context}{project.grade && ` · ${project.grade}`}</p>}
        <p className="mt-4 text-sm leading-7 text-slate-600">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">{project.technologies.map((technology) => <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600" key={technology}>{technology}</span>)}</div>
        <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-600">Découvrir l'étude de cas <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
      </div>
    </article>
  </Link>;
}

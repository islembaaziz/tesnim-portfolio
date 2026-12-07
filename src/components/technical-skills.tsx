import { Database, Layers3, LineChart, Network, PanelsTopLeft } from "lucide-react";
import { skills } from "@/data/profile";

const icons = [Layers3, LineChart, Network, Database, PanelsTopLeft];

export function TechnicalSkills() {
  return <section id="competences" className="container-wide py-24">
    <div className="max-w-2xl"><p className="eyebrow">Compétences techniques</p><h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">Des outils au service de décisions lisibles.</h2><p className="mt-5 text-lg leading-8 text-slate-600">Une pratique centrée sur la Business Intelligence, l’architecture des données et la restitution des analyses.</p></div>
    <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill, index) => { const Icon = icons[index] ?? Layers3; return <article className={`card p-6 ${index === 0 ? "border-t-4 border-t-blue-600" : index === 2 ? "border-t-4 border-t-teal-600" : ""}`} key={skill.title}>
        <div className="flex items-center justify-between"><Icon className="text-blue-600" size={24} aria-hidden="true" /><span className="text-xs font-bold text-slate-300">0{index + 1}</span></div>
        <h3 className="mt-7 text-lg font-bold text-slate-900">{skill.title}</h3>
        <div className="mt-5 flex flex-wrap gap-2">{skill.items.map((item) => <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600" key={item}>{item}</span>)}</div>
      </article>; })}
    </div>
  </section>;
}

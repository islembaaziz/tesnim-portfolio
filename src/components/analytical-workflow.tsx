const workflow = [["01", "Collecter", "Sources fiables"], ["02", "Préparer", "Nettoyage · ETL"], ["03", "Structurer", "Modèle analytique"], ["04", "Analyser", "Indicateurs"], ["05", "Restituer", "Tableaux de bord"], ["06", "Décider", "Lecture métier"]] as const;

export function AnalyticalWorkflow() {
  return <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6" aria-label="Workflow analytique de la donnée à la décision">
    <div className="mb-5 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.16em] text-blue-600">Data to decision</span><span className="text-xs font-semibold text-slate-400">Méthode de travail</span></div>
    <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">{workflow.map(([number, title, description]) => <div className="relative rounded-xl border border-slate-200 bg-slate-50 p-3" key={number}><span className="text-[10px] font-black text-blue-600">{number}</span><p className="mt-3 text-sm font-bold text-slate-900">{title}</p><p className="mt-1 text-[11px] leading-4 text-slate-500">{description}</p></div>)}</div>
  </div>;
}

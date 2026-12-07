"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { dashboardCategories, dashboardScreenshots, type DashboardCategory } from "@/data/dashboard";

export function DashboardGallery() {
  const [category, setCategory] = useState<DashboardCategory>("Bilan et rentabilité");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const visibleScreenshots = useMemo(() => dashboardScreenshots.filter((item) => item.category === category), [category]);
  const selected = visibleScreenshots[selectedIndex] ?? visibleScreenshots[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") setSelectedIndex((index) => (index + 1) % visibleScreenshots.length);
      if (event.key === "ArrowLeft") setSelectedIndex((index) => (index - 1 + visibleScreenshots.length) % visibleScreenshots.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, visibleScreenshots.length]);

  if (!selected) return null;

  return <section aria-labelledby="gallery-title" className="not-prose mt-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wider text-blue-600">Exploration du rapport</p><h3 id="gallery-title" className="mt-2 text-2xl font-bold text-slate-900">Les pages Power BI</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Captures exportées du rapport fourni. Les valeurs visibles correspondent aux filtres présents au moment de l’export.</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">{dashboardScreenshots.length} captures reçues</span></div>
    <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Catégories du rapport Power BI">{dashboardCategories.map((item) => <button key={item} type="button" role="tab" aria-selected={category === item} onClick={() => { setCategory(item); setSelectedIndex(0); }} className={`focus-ring rounded-full px-4 py-2 text-sm font-bold transition ${category === item ? "bg-blue-600 text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"}`}>{item}</button>)}</div>
    <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_250px]"><div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"><button type="button" className="focus-ring group relative block aspect-[16/9] w-full" onClick={() => setLightboxOpen(true)} aria-label={`Ouvrir la capture ${selected.title} en plein écran`}><Image src={selected.src} alt={selected.alt} fill sizes="(max-width: 1024px) 100vw, 800px" className="object-contain transition group-hover:scale-[1.01]" priority={category === "Bilan et rentabilité" && selectedIndex === 0}/><span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-slate-900/80 text-white opacity-0 transition group-hover:opacity-100"><Maximize2 size={17}/></span></button><div className="border-t border-slate-200 bg-white p-5"><h4 className="font-bold text-slate-900">{selected.title}</h4><p className="mt-2 text-sm leading-6 text-slate-600">{selected.caption}</p></div></div><div className="grid content-start grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">{visibleScreenshots.map((item, index) => <button type="button" key={item.src} onClick={() => setSelectedIndex(index)} aria-label={`Afficher ${item.title}`} aria-current={selected.src === item.src} className={`focus-ring overflow-hidden rounded-xl border-2 bg-white text-left transition ${selected.src === item.src ? "border-blue-600 shadow-md" : "border-slate-200 hover:border-blue-300"}`}><span className="relative block aspect-[16/9]"><Image src={item.src} alt="" fill sizes="250px" className="object-cover" /></span><span className="block p-2 text-xs font-bold leading-4 text-slate-700">{item.title}</span></button>)}</div></div>
    {lightboxOpen && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/90 p-4" role="dialog" aria-modal="true" aria-label={`Capture ${selected.title}`}><button type="button" className="focus-ring absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-slate-900" onClick={() => setLightboxOpen(false)} aria-label="Fermer la vue plein écran"><X size={20}/></button><button type="button" className="focus-ring absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-900 sm:left-8" onClick={() => setSelectedIndex((index) => (index - 1 + visibleScreenshots.length) % visibleScreenshots.length)} aria-label="Capture précédente"><ChevronLeft/></button><div className="relative h-[78vh] w-[86vw]"><Image src={selected.src} alt={selected.alt} fill sizes="90vw" className="object-contain" /></div><button type="button" className="focus-ring absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-900 sm:right-8" onClick={() => setSelectedIndex((index) => (index + 1) % visibleScreenshots.length)} aria-label="Capture suivante"><ChevronRight/></button><p className="absolute bottom-5 left-1/2 max-w-xl -translate-x-1/2 text-center text-sm font-semibold text-white">{selected.title} · {selected.caption}</p></div>}
  </section>;
}

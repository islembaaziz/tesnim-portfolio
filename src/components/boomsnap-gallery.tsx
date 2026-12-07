"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { boomSnapScreenshots } from "@/data/boomsnap";

export function BoomSnapGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const selected = boomSnapScreenshots[selectedIndex];
  const previous = () => setSelectedIndex((index) => (index - 1 + boomSnapScreenshots.length) % boomSnapScreenshots.length);
  const next = () => setSelectedIndex((index) => (index + 1) % boomSnapScreenshots.length);

  return <section className="not-prose mt-8" aria-labelledby="boomsnap-gallery-title">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="text-xs font-bold uppercase tracking-wider text-blue-600">Interface du projet</p><h3 id="boomsnap-gallery-title" className="mt-2 text-2xl font-bold text-slate-900">Interface et suivi de l'engagement</h3></div>
      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">2 vues du tableau de bord</span>
    </div>
    <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_250px]">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        <button type="button" className="focus-ring group relative block aspect-[16/9] w-full" onClick={() => setLightboxOpen(true)} aria-label={`Ouvrir ${selected.title} en plein écran`}>
          <Image src={selected.src} alt={selected.alt} fill sizes="(max-width: 1024px) 100vw, 800px" className="object-contain" priority={selectedIndex === 0} />
          <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-slate-900/80 text-white opacity-0 transition group-hover:opacity-100"><Maximize2 size={17} /></span>
        </button>
        <div className="border-t border-slate-200 bg-white p-5"><h4 className="font-bold text-slate-900">{selected.title}</h4><p className="mt-2 text-sm leading-6 text-slate-600">{selected.description}</p></div>
      </div>
      <div className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {boomSnapScreenshots.map((item, index) => <button type="button" key={item.src} onClick={() => setSelectedIndex(index)} aria-label={`Afficher ${item.title}`} aria-current={index === selectedIndex} className={`focus-ring overflow-hidden rounded-xl border-2 bg-white text-left transition ${index === selectedIndex ? "border-blue-600 shadow-md" : "border-slate-200 hover:border-blue-300"}`}><span className="relative block aspect-[16/9]"><Image src={item.src} alt="" fill sizes="250px" className="object-cover" /></span><span className="block p-2 text-xs font-bold leading-4 text-slate-700">{item.title}</span></button>)}
      </div>
    </div>
    {lightboxOpen && <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/90 p-4" role="dialog" aria-modal="true" aria-label={`Capture ${selected.title}`}>
      <button type="button" className="focus-ring absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-slate-900" onClick={() => setLightboxOpen(false)} aria-label="Fermer la vue plein écran"><X size={20} /></button>
      <button type="button" className="focus-ring absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-900 sm:left-8" onClick={previous} aria-label="Capture précédente"><ChevronLeft /></button>
      <div className="relative h-[78vh] w-[86vw]"><Image src={selected.src} alt={selected.alt} fill sizes="90vw" className="object-contain" /></div>
      <button type="button" className="focus-ring absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-900 sm:right-8" onClick={next} aria-label="Capture suivante"><ChevronRight /></button>
      <p className="absolute bottom-5 left-1/2 max-w-xl -translate-x-1/2 text-center text-sm font-semibold text-white">{selected.title} · {selected.description}</p>
    </div>}
  </section>;
}

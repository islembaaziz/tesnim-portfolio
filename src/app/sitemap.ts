import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://tesnim-ben-khemis.vercel.app"; return [{ url: base }, { url: `${base}/projets` }, ...projects.map(p => ({ url: `${base}/projets/${p.slug}` }))]; }

import Image from "next/image";
import { BarChart3 } from "lucide-react";

export function VisualPipeline() {
  return <div className="hero-portrait relative min-h-[460px] overflow-hidden sm:min-h-[560px]" aria-label="Portrait de Tesnim Ben Khemis entouré de ses technologies d'analyse">
    <div className="hero-portrait-glow" aria-hidden="true" />
    <div className="hero-portrait-grid" aria-hidden="true" />
    <Image src="/images/profile/tesnim-portrait.png" alt="Tesnim Ben Khemis, étudiante en Business Analytics" width={460} height={528} priority className="hero-portrait-image absolute bottom-0 left-1/2 z-10 w-[min(460px,92%)] object-contain object-bottom" />
    <div className="floating-tech floating-tech-powerbi" aria-label="Power BI"><span className="powerbi-mark" aria-hidden="true"><i /><i /><i /></span><span>Power BI</span></div>
    <div className="floating-tech floating-tech-python" aria-label="Python"><span className="python-mark" aria-hidden="true">Py</span><span>Python</span></div>
    <div className="floating-tech floating-tech-sql" aria-label="SQL"><span className="sql-mark" aria-hidden="true">SQL</span><span>SQL</span></div>
    <div className="floating-chart" aria-hidden="true"><BarChart3 size={18} /><span /><span /><span /></div>
  </div>;
}

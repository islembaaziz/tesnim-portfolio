import Image from "next/image";
import { BarChart3 } from "lucide-react";

export function VisualPipeline() {
  return <div className="hero-portrait relative min-h-[520px] overflow-hidden sm:min-h-[620px]" aria-label="Portrait de Tesnim Ben Khemis entouré de ses technologies d'analyse">
    <div className="hero-portrait-glow" aria-hidden="true" />
    <div className="hero-portrait-grid" aria-hidden="true" />
    <Image src="/images/profile/tesnim-portrait.png" alt="Tesnim Ben Khemis, étudiante en Business Analytics" width={540} height={620} priority className="hero-portrait-image absolute bottom-[2%] left-1/2 z-10 w-[540px] max-w-none object-contain object-bottom" />
    <div className="floating-tech floating-tech-powerbi" aria-label="Power BI"><span className="powerbi-mark" aria-hidden="true"><i /><i /><i /></span><span>Power BI</span></div>
    <div className="floating-tech floating-tech-python" aria-label="Python"><Image className="technology-logo technology-logo-python" src="/images/hero/python-logo.webp" alt="" width={22} height={22} /><span>Python</span></div>
    <div className="floating-tech floating-tech-sql" aria-label="SQL"><Image className="technology-logo technology-logo-sql" src="/images/hero/sql-logo.jpg" alt="" width={22} height={22} /><span>SQL</span></div>
    <div className="floating-chart" aria-hidden="true"><BarChart3 size={18} /><span /><span /><span /></div>
  </div>;
}

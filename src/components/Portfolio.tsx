import { useState, useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioImages } from "../data/content";
import { ZoomIn, X, Info } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ProjectModalProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  project: any;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative bg-neutral-900 w-full max-w-5xl max-h-[90vh] md:max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 p-2 bg-black/50 text-white rounded-full hover:bg-amber-500 transition-colors backdrop-blur-md"
          aria-label="Fechar"
        >
          <X className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        {/* Image Section - Optimized for Mobile */}
        <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-auto bg-black relative flex-shrink-0">
          <img
            src={project.src}
            alt={project.title}
            className="w-full h-full object-contain md:object-cover"
          />
        </div>

        {/* Content Section - Scrollable on mobile */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto">
          <div className="flex-1 flex flex-col justify-center">
            <span className="text-amber-500 font-bold tracking-wider uppercase text-xs md:text-sm mb-2">
              {project.category}
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
              {project.title}
            </h3>
            <p className="text-neutral-300 mb-6 md:mb-8 text-sm md:text-base leading-relaxed">
              Este registro demonstra a excelência técnica e o rigor nos
              procedimentos de segurança adotados em nossas operações. Este tipo
              de intervenção exige conhecimento aprofundado em normas
              regulamentadoras (NR10) e precisão na execução.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3 text-neutral-300 bg-neutral-800 p-4 rounded-lg border border-neutral-700">
                <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Garantia de conformidade com padrões técnicos internacionais e
                  normas de segurança vigentes.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const containerRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState<
    (typeof portfolioImages)[0] | null
  >(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Use 'fromTo' to ensure explicit start and end states
      // Set start to a bit earlier (top 85%) to ensure they trigger easily
      const items = gsap.utils.toArray(".portfolio-item");

      gsap.fromTo(
        items,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%", // Trigger earlier
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="portfolio"
      ref={containerRef}
      className="py-24 bg-neutral-950 text-white min-h-screen"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-amber-400 font-bold tracking-widest uppercase mb-2">
            Portfolio
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">
            Projetos &amp; Serviços
          </h3>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Galeria de atuações em campo, demonstrando capacidade técnica e
            segurança operacional.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {portfolioImages.map((item, idx) => (
            <div
              key={idx}
              className="portfolio-item group relative aspect-[3/4] bg-neutral-900 rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-amber-500/20 transition-all duration-500 opacity-0" // Added opacity-0 class to prevent flash before animation
              onClick={() => setSelectedProject(item)}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-amber-400 text-xs font-bold tracking-wider uppercase mb-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {item.category}
                </span>
                <h4 className="text-base font-bold text-white leading-tight mb-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75 line-clamp-2">
                  {item.title}
                </h4>

                <button className="flex items-center gap-2 text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                  <ZoomIn className="w-4 h-4" />
                  <span>Saiba mais</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

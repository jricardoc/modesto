import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { curriculumData } from "../data/content";
import { Briefcase, GraduationCap, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".anim-text", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".anim-card", {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".experience-section",
          start: "top 75%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-24 bg-neutral-900 text-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="anim-text text-amber-400 font-bold tracking-widest uppercase mb-2">
            Sobre Mim
          </h2>
          <h3 className="anim-text text-3xl md:text-5xl font-bold mb-6">
            Eletricista Profissional & <br /> Gestor de Manutenção
          </h3>
          <p className="anim-text text-neutral-400 text-lg leading-relaxed border-l-4 border-amber-500 pl-6">
            {curriculumData.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto experience-section">
          {/* Experience */}
          <div>
            <h4 className="flex items-center gap-2 text-2xl font-bold mb-8 text-neutral-200">
              <Briefcase className="text-blue-500" /> Experiência
            </h4>
            <div className="space-y-8">
              {curriculumData.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="anim-card relative pl-8 border-l border-neutral-700 pb-2"
                >
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                    <h5 className="text-xl font-bold text-white">{exp.role}</h5>
                    <span className="text-sm font-mono text-neutral-500 bg-neutral-800 px-2 py-1 rounded">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-amber-400 text-sm mb-3 font-medium">
                    {exp.company}
                  </p>
                  <p className="text-neutral-400 text-sm mb-3">
                    {exp.description}
                  </p>
                  <ul className="list-disc list-inside text-neutral-500 text-sm space-y-1">
                    {exp.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack & Education */}
          <div className="space-y-12">
            <div>
              <h4 className="flex items-center gap-2 text-2xl font-bold mb-8 text-neutral-200">
                <GraduationCap className="text-amber-500" /> Formação
              </h4>
              <div className="anim-card bg-neutral-800/50 p-6 rounded-xl border border-neutral-700 hover:border-amber-500/50 transition-colors">
                <h5 className="text-xl font-bold text-white mb-1">
                  {curriculumData.education.degree}
                </h5>
                <p className="text-neutral-400 mb-2">
                  {curriculumData.education.school}
                </p>
                <span className="text-sm text-neutral-500">
                  Conclusão: {curriculumData.education.year}
                </span>
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-2xl font-bold mb-8 text-neutral-200">
                <Zap className="text-yellow-400" /> Competências
              </h4>
              <div className="anim-card flex flex-wrap gap-2">
                {curriculumData.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-neutral-800 text-neutral-300 text-sm font-medium rounded-full border border-neutral-700 hover:border-yellow-400 hover:text-white transition-all cursor-default hover:shadow-[0_0_15px_rgba(250,204,21,0.2)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
}

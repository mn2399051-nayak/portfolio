import { useEffect, useRef } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolio';

function ProjectCard({ project, index }) {
  return (
    <div
      className="reveal card overflow-hidden hover-lift group flex flex-col"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Card header with gradient */}
      <div
        className={`h-44 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-20 h-20 rounded-full border-2 border-white/40" />
          <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full border-2 border-white/40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-white/20" />
        </div>

        <div className="text-center z-10">
          <div className="text-6xl mb-2 group-hover:scale-110 transition-transform duration-300">
            {project.emoji}
          </div>
          <span className="text-white/80 text-xs font-medium tracking-wider uppercase">
            #{String(project.id).padStart(2, '0')} Project
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors duration-200">
          {project.title}
        </h3>

        <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech stack tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200
                       text-slate-700 font-medium text-sm hover:border-slate-900 hover:bg-slate-900 hover:text-white
                       transition-all duration-200"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl
                       bg-primary-600 text-white font-medium text-sm hover:bg-primary-700
                       transition-all duration-200 shadow-sm"
            aria-label={`View ${project.title} live demo`}
          >
            <ExternalLink size={16} /> Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section-padding bg-slate-50" ref={sectionRef}>
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-2">
            What I've built
          </p>
          <h2 className="section-title">Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle mx-auto text-center">
            A collection of projects I've built to practice and apply my skills.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* More projects CTA */}
        <div className="text-center mt-10 reveal">
          <a
            href="https://github.com/mn2399051-nayak"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            aria-label="View all projects on GitHub"
          >
            <Github size={18} /> View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

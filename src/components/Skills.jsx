import { useEffect, useRef, useState } from 'react';
import { skills } from '../data/portfolio';

function SkillBar({ name, level, animate }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-700">{name}</span>
        <span className="text-xs text-slate-400 font-mono">{level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{ width: animate ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reveal elements
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
            setAnimate(true);
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section-padding bg-white" ref={sectionRef}>
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-2">
            What I work with
          </p>
          <h2 className="section-title">My Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle mx-auto text-center">
            Technologies and tools I've been learning and using to build projects.
          </p>
        </div>

        {/* Skill categories grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {skills.map((category, idx) => (
            <div
              key={category.category}
              className="reveal card p-6 hover-lift"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-xl">
                  {category.icon}
                </div>
                <h3 className="font-bold text-slate-800">{category.category}</h3>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {category.items.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    animate={animate}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <div className="mt-12 reveal">
          <div className="card p-6 bg-gradient-to-br from-slate-50 to-primary-50/30">
            <h3 className="text-center font-bold text-slate-700 mb-5 text-sm uppercase tracking-widest">
              Technologies I've Worked With
            </h3>
            <div className="flex flex-wrap justify-center gap-2.5">
              {[
                'JavaScript', 'React.js', 'HTML5', 'CSS3', 'Tailwind CSS',
                'Python', 'Java', 'C++', 'Git', 'GitHub', 'VS Code',
                'Figma', 'Bootstrap', 'Vite',
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-full text-sm font-medium
                             shadow-sm hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50
                             transition-all duration-200 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

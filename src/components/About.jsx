import { useEffect, useRef } from 'react';
import { MapPin, Mail, Phone, Code2, Lightbulb, Target } from 'lucide-react';
import { personalInfo, aboutPoints, hobbies, languages } from '../data/portfolio';

const highlights = [
  {
    icon: <Code2 size={22} className="text-primary-600" />,
    label: 'Current Focus',
    value: 'Full-Stack & Web Dev',
    bg: 'bg-primary-50',
  },
  {
    icon: <Lightbulb size={22} className="text-amber-500" />,
    label: 'Learning',
    value: 'React • Node.js • APIs',
    bg: 'bg-amber-50',
  },
  {
    icon: <Target size={22} className="text-emerald-600" />,
    label: 'Goal',
    value: 'Junior Developer Role',
    bg: 'bg-emerald-50',
  },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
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
    <section id="about" className="section-padding bg-slate-50" ref={sectionRef}>
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-2">
            Get to know me
          </p>
          <h2 className="section-title">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div className="space-y-6">
            <div className="card p-6 reveal">
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                Who I Am
              </h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                {personalInfo.bio}
              </p>

              {/* Contact details */}
              <div className="space-y-3 mt-5 pt-5 border-t border-slate-100">
                <div className="flex items-center gap-3 text-slate-600">
                  <MapPin size={16} className="text-primary-500 flex-shrink-0" />
                  <span className="text-sm">
                    <span className="font-medium">College:</span> Patiala, Punjab, India
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <MapPin size={16} className="text-rose-400 flex-shrink-0" />
                  <span className="text-sm">
                    <span className="font-medium">Hometown:</span> Hazaribagh, Jharkhand
                  </span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <Mail size={16} className="text-primary-500 flex-shrink-0" />
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm hover:text-primary-600 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <Phone size={16} className="text-primary-500 flex-shrink-0" />
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="text-sm hover:text-primary-600 transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Highlights row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 reveal">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className={`card p-4 ${h.bg} border-0 text-center hover-lift`}
                >
                  <div className="flex justify-center mb-2">{h.icon}</div>
                  <p className="text-xs text-slate-500 font-medium mb-1">{h.label}</p>
                  <p className="text-sm font-semibold text-slate-800">{h.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Points, hobbies, languages */}
          <div className="space-y-6">
            <div className="card p-6 reveal">
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                What I'm About
              </h3>
              <ul className="space-y-3">
                {aboutPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-primary-500" />
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{point}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hobbies */}
            <div className="card p-6 reveal">
              <h3 className="text-lg font-bold text-slate-800 mb-4">
                Interests & Hobbies
              </h3>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((h) => (
                  <span
                    key={h.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                  >
                    <span>{h.icon}</span> {h.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="card p-6 reveal">
              <h3 className="text-lg font-bold text-slate-800 mb-4">
                Languages
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3"
                  >
                    <span className="font-semibold text-slate-800 text-sm">
                      {lang.name}
                    </span>
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full font-medium">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

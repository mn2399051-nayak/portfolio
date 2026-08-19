import { useEffect, useRef } from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { education } from '../data/portfolio';

function EducationCard({ item, index, isLast }) {
  return (
    <div className="reveal flex gap-5 sm:gap-8">
      {/* Timeline connector */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md text-2xl
            ${item.current
              ? 'bg-gradient-to-br from-primary-500 to-indigo-600 text-white'
              : 'bg-white border-2 border-slate-200'
            }`}
        >
          {item.icon}
        </div>
        {!isLast && (
          <div className="w-0.5 flex-1 bg-gradient-to-b from-primary-200 to-slate-200 mt-3 mb-3 min-h-8" />
        )}
      </div>

      {/* Content card */}
      <div
        className={`card p-5 sm:p-6 mb-6 flex-1 hover-lift
          ${item.current ? 'border-primary-200 bg-primary-50/30' : ''}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
          <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-snug">
            {item.degree}
          </h3>
          {item.current && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Current
            </span>
          )}
        </div>

        <p className="font-semibold text-primary-600 text-sm mb-2">
          {item.institution}
        </p>

        <div className="flex flex-wrap gap-4 mb-3">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs">
            <Calendar size={13} />
            <span>{item.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500 text-xs">
            <MapPin size={13} />
            <span>{item.location}</span>
          </div>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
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
    <section id="education" className="section-padding bg-white" ref={sectionRef}>
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-2">
            My Academic Journey
          </p>
          <h2 className="section-title">Education</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle mx-auto text-center">
            My academic background and the institutions that shaped my foundation.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {education.map((item, index) => (
            <EducationCard
              key={item.degree}
              item={item}
              index={index}
              isLast={index === education.length - 1}
            />
          ))}
        </div>

        {/* Info banner */}
        <div className="mt-8 max-w-3xl mx-auto reveal">
          <div className="bg-gradient-to-r from-primary-50 to-indigo-50 border border-primary-100 rounded-2xl p-6 text-center">
            <p className="text-slate-700 font-medium text-sm leading-relaxed">
              🎯 Currently in <span className="font-bold text-primary-700">1st Year</span> of B.Tech CSE at SVIET
              and actively building projects to strengthen practical skills alongside academics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download, ChevronRight } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const roles = personalInfo.role;

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayed, setDisplayed]   = useState('');
  const [isDeleting, setIsDeleting]  = useState(false);

  // Typewriter effect
  useEffect(() => {
    const fullText = roles[currentRole];
    let timeout;

    if (!isDeleting && displayed.length < fullText.length) {
      timeout = setTimeout(() => setDisplayed(fullText.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === fullText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, currentRole]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-pattern overflow-hidden"
    >
      {/* Decorative blobs */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50"
      />

      <div className="container-max section-padding relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left: Text Content ── */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Open to Internships & Opportunities
            </div>

            {/* Greeting */}
            <p className="text-slate-500 text-lg font-medium mb-2">
              Hi there, I'm
            </p>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-4">
              {personalInfo.name.split(' ')[0]}{' '}
              <span className="gradient-text">{personalInfo.name.split(' ')[1]}</span>
            </h1>

            {/* Animated role */}
            <div className="h-10 mb-6">
              <p className="text-xl sm:text-2xl font-semibold text-primary-600 typewriter-cursor">
                {displayed}
              </p>
            </div>

            {/* Bio */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              B.Tech CSE student at{' '}
              <span className="font-semibold text-slate-800">SVIET, Patiala</span>.
              Passionate about building clean, scalable web applications and
              turning ideas into reality with code.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-primary"
                aria-label="View my projects"
              >
                View Projects <ChevronRight size={18} />
              </button>

              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-outline"
                aria-label="Download Resume"
              >
                <Download size={18} /> Resume
              </a>

              <button
                onClick={() => scrollToSection('contact')}
                className="btn-ghost"
                aria-label="Contact me"
              >
                <Mail size={18} /> Contact Me
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <span className="text-slate-400 text-sm">Find me on:</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors duration-200 group"
                aria-label="GitHub Profile"
              >
                <Github size={20} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium hidden sm:block">GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-primary-600 transition-colors duration-200 group"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium hidden sm:block">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* ── Right: Avatar Card ── */}
          <div className="flex-shrink-0 animate-fade-in">
            <div className="relative">
              {/* Animated ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-400 to-indigo-500 blur-xl opacity-20 animate-pulse-slow" />

              {/* Avatar wrapper */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl animate-float">
                {/* Gradient placeholder avatar */}
                <div className="w-full h-full bg-gradient-to-br from-primary-100 via-primary-50 to-indigo-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-primary-400 to-indigo-500 flex items-center justify-center mx-auto mb-3 shadow-inner">
                      <span className="text-white text-5xl sm:text-6xl font-extrabold select-none">
                        MN
                      </span>
                    </div>
                    <p className="text-primary-700 font-semibold text-sm">Manish Nayak</p>
                  </div>
                </div>
              </div>

              {/* Tech badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-lg border border-slate-100 px-5 py-2 flex items-center gap-2">
                <span className="text-lg">⚡</span>
                <span className="text-slate-700 font-semibold text-sm">React + Tailwind</span>
              </div>

              {/* Location badge */}
              <div className="absolute -top-3 -right-3 bg-white rounded-2xl shadow-lg border border-slate-100 px-4 py-2 flex items-center gap-1.5">
                <span>📍</span>
                <span className="text-slate-700 font-semibold text-xs">Patiala, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="flex justify-center mt-16 lg:mt-20">
          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-primary-500 transition-colors duration-200 group"
            aria-label="Scroll to About section"
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <ArrowDown size={20} className="animate-bounce group-hover:text-primary-500" />
          </button>
        </div>
      </div>
    </section>
  );
}

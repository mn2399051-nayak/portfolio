import { useEffect, useRef, useState } from 'react';
import { Mail, Github, Linkedin, Phone, Send, CheckCircle, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const contactLinks = [
  {
    icon: <Mail size={22} />,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: 'hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600',
    iconBg: 'bg-rose-50 text-rose-500',
  },
  {
    icon: <Github size={22} />,
    label: 'GitHub',
    value: 'mn2399051-nayak',
    href: personalInfo.github,
    color: 'hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900',
    iconBg: 'bg-slate-100 text-slate-700',
  },
  {
    icon: <Linkedin size={22} />,
    label: 'LinkedIn',
    value: 'manish-nayak-36a212346',
    href: personalInfo.linkedin,
    color: 'hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700',
    iconBg: 'bg-blue-50 text-blue-600',
  },
  {
    icon: <Phone size={22} />,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    color: 'hover:border-green-300 hover:bg-green-50 hover:text-green-700',
    iconBg: 'bg-green-50 text-green-600',
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm]         = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors]      = useState({});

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

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required.';
    if (!form.email.trim())   e.email   = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.message.trim()) e.message = 'Message cannot be empty.';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // Frontend-only: show success message
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding bg-slate-50" ref={sectionRef}>
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="text-primary-600 font-semibold text-sm uppercase tracking-widest mb-2">
            Get in Touch
          </p>
          <h2 className="section-title">Contact Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full mx-auto mb-4" />
          <p className="section-subtitle mx-auto text-center">
            Have an opportunity, project idea, or just want to say hello? I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact info */}
          <div className="space-y-5 reveal">
            <div className="card p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                Let's Connect 👋
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                I'm currently open to internship opportunities, collaborative projects, and
                entry-level developer roles. Feel free to reach out through any of the channels
                below — I typically respond within 24 hours.
              </p>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <MapPin size={14} className="text-primary-500" />
                Patiala, Punjab, India (Open to Remote)
              </div>
            </div>

            {/* Contact link cards */}
            <div className="grid sm:grid-cols-2 gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`card p-4 flex items-center gap-3 border border-slate-200 transition-all duration-200 ${link.color}`}
                  aria-label={`Contact via ${link.label}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${link.iconBg}`}>
                    {link.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-0.5">
                      {link.label}
                    </p>
                    <p className="text-sm font-medium text-slate-800 truncate">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="card p-6 sm:p-8 reveal">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Message Received! 🎉</h3>
                <p className="text-slate-600 text-sm mb-6">
                  Thanks for reaching out! I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline text-sm px-5 py-2"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h3 className="font-bold text-slate-900 text-lg mb-5">Send a Message</h3>

                {/* Name & Email row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Manish Nayak"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 placeholder:text-slate-400
                        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all
                        ${errors.name ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50 hover:border-slate-300'}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 placeholder:text-slate-400
                        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all
                        ${errors.email ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50 hover:border-slate-300'}`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship Opportunity / Project Collaboration"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:border-slate-300 text-sm
                      text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2
                      focus:ring-primary-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Hi Manish, I'd like to talk about..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 placeholder:text-slate-400
                      focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                      transition-all resize-none
                      ${errors.message ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50 hover:border-slate-300'}`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  <Send size={18} /> Send Message
                </button>

                <p className="text-center text-xs text-slate-400">
                  This is a frontend-only form — no data is sent to a server.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

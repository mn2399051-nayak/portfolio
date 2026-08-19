// ============================================================
//  portfolio.js — All portfolio data for Manish Nayak
// ============================================================

export const personalInfo = {
  name: "Manish Nayak",
  tagline: "Frontend & Full-Stack Developer",
  role: ["Frontend Developer", "Full-Stack Developer", "Student Developer"],
  bio: "Ambitious B.Tech CSE fresher with a passion for full-stack development, web development, and game design. I love turning ideas into real-world applications and thrive on collaborative problem-solving. Currently in my first year at SVIET, I'm focused on building strong fundamentals and contributing to meaningful projects.",
  location: "Patiala, Punjab, India",
  hometown: "Hazaribagh, Jharkhand",
  email: "mk5398264493@gmail.com",
  phone: "+91 6205361168",
  github: "https://github.com/mn2399051-nayak",
  linkedin: "https://www.linkedin.com/in/manish-nayak-36a212346",
  resumeUrl: "#", // Replace with actual hosted resume URL
};

export const aboutPoints = [
  "B.Tech Computer Science Engineering student at Swami Vivekanand Institute of Engineering & Technology (SVIET), Patiala — Batch 2025–2029.",
  "Passionate about full-stack web development, game design, and cybersecurity.",
  "Currently learning React.js, Node.js, and modern web technologies.",
  "Strong believer in hands-on learning — I build projects to apply what I study.",
  "Open to internships, collaborative projects, and entry-level developer opportunities.",
];

export const skills = [
  {
    category: "Languages",
    icon: "💻",
    items: [
      { name: "JavaScript", level: 75 },
      { name: "Python", level: 65 },
      { name: "Java", level: 60 },
      { name: "C++", level: 55 },
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
    ],
  },
  {
    category: "Frontend",
    icon: "🎨",
    items: [
      { name: "React.js", level: 70 },
      { name: "Tailwind CSS", level: 75 },
      { name: "Bootstrap", level: 70 },
      { name: "Responsive Design", level: 80 },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠️",
    items: [
      { name: "Git", level: 70 },
      { name: "GitHub", level: 75 },
      { name: "VS Code", level: 90 },
      { name: "Figma", level: 60 },
    ],
  },
  {
    category: "Soft Skills",
    icon: "🤝",
    items: [
      { name: "Teamwork", level: 90 },
      { name: "Leadership", level: 80 },
      { name: "Critical Thinking", level: 85 },
      { name: "Time Management", level: 80 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    description:
      "A fully responsive personal portfolio built with React.js and Tailwind CSS. Showcases skills, projects, education and contact info. Clean light theme with smooth animations and mobile-first design.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "Vite"],
    github: "https://github.com/mn2399051-nayak",
    demo: "#",
    color: "from-blue-500 to-indigo-600",
    emoji: "🌐",
  },
  {
    id: 2,
    title: "Student Management System",
    description:
      "A web-based student management system that allows tracking of student records, grades, and attendance. Built with a focus on clean UI and data management using local storage.",
    tech: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
    github: "https://github.com/mn2399051-nayak",
    demo: "#",
    color: "from-emerald-500 to-teal-600",
    emoji: "📚",
  },
  {
    id: 3,
    title: "Interactive Quiz App",
    description:
      "A dynamic quiz application with multiple categories, timer, score tracking, and result summary. Designed with a modern card-based UI and smooth transitions.",
    tech: ["React.js", "JavaScript", "CSS3", "React Hooks"],
    github: "https://github.com/mn2399051-nayak",
    demo: "#",
    color: "from-violet-500 to-purple-600",
    emoji: "🎯",
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Swami Vivekanand Institute of Engineering & Technology (SVIET)",
    location: "Ramnagar, Banur, Patiala, Punjab",
    duration: "2025 – 2029",
    description:
      "Currently pursuing B.Tech CSE with a focus on software development, data structures, and web technologies. Actively involved in technical clubs and collaborative coding initiatives.",
    icon: "🎓",
    current: true,
  },
  {
    degree: "12th Standard (Higher Secondary Education)",
    institution: "Annada College",
    location: "Hazaribagh, Jharkhand",
    duration: "Passed Out 2024",
    description:
      "Completed higher secondary education with strong foundation in Science and Mathematics.",
    icon: "📖",
    current: false,
  },
  {
    degree: "10th Standard (Secondary Education)",
    institution: "Munam Public School",
    location: "Maharajganj",
    duration: "Passed Out 2022",
    description:
      "Completed secondary education with distinction, developing early interests in computers and technology.",
    icon: "🏫",
    current: false,
  },
];

export const hobbies = [
  { name: "Listening to Music", icon: "🎵" },
  { name: "Reading Books", icon: "📚" },
  { name: "Playing Football", icon: "⚽" },
  { name: "Web Development", icon: "💻" },
  { name: "Game Design", icon: "🎮" },
];

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Native" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

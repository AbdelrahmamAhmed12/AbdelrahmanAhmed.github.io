// ============================================================
//  Edit this file to change everything shown on the portfolio.
//  You don't need to touch index.html, style.css or main.js.
// ============================================================

window.PORTFOLIO = {
  name: "Abdelrahman Ahmed",
  role: "Software Developer",
  tagline:
    "I design and build fast, reliable and well-crafted web applications, from clean interfaces to the systems behind them.",
  location: "Egypt",
  email: "you@example.com", // TODO: your public contact email
  photo: "", // optional: e.g. "assets/photo.jpg" (square image works best). Initials are shown if empty.
  cv: "", // optional: e.g. "assets/cv.pdf"
  available: true, // shows the green "Available for opportunities" badge
  availableText: "Available for new opportunities",

  // Short facts shown in the hero card
  facts: [
    { label: "Focus", value: "Full-stack web" },
    { label: "Experience", value: "2+ years" },
    { label: "Based in", value: "Egypt" },
  ],

  about: [
    "I'm a software developer who cares about writing clean, maintainable code and shipping products people enjoy using. Replace this paragraph with a short introduction about yourself.",
    "Use this second paragraph for your approach to work, what you're currently learning, and the kind of role or projects you're looking for.",
  ],

  skills: {
    Languages: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"],
    "Frameworks & Libraries": ["React", "Next.js", "Node.js", "Express", "Tailwind CSS"],
    "Tools & Platforms": ["Git", "GitHub", "Docker", "PostgreSQL", "Figma"],
  },

  projects: [
    {
      title: "Project One",
      description:
        "A short, outcome-focused description: what the project does, who it's for, and the problem it solves.",
      tags: ["React", "Node.js", "PostgreSQL"],
      repo: "https://github.com/AbdelrahmamAhmed12",
      demo: "",
    },
    {
      title: "Project Two",
      description:
        "Highlight what you built yourself and one technical challenge you solved along the way.",
      tags: ["Python", "REST API"],
      repo: "https://github.com/AbdelrahmamAhmed12",
      demo: "",
    },
    {
      title: "Project Three",
      description:
        "Keep each description to one or two sentences so the cards stay consistent and easy to scan.",
      tags: ["TypeScript", "Next.js"],
      repo: "https://github.com/AbdelrahmamAhmed12",
      demo: "",
    },
    {
      title: "Project Four",
      description: "Delete or add projects freely; the layout adapts automatically.",
      tags: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/AbdelrahmamAhmed12",
      demo: "",
    },
  ],

  // Work experience, internships, courses or education. Delete the whole list to hide the section.
  experience: [
    {
      title: "Your Role",
      place: "Company Name",
      period: "2024 — Present",
      details: "One or two lines about your impact: what you built, improved or delivered.",
    },
    {
      title: "Degree / Course",
      place: "University / Platform",
      period: "2020 — 2024",
      details: "Relevant coursework, graduation project or certificates.",
    },
  ],

  links: {
    github: "https://github.com/AbdelrahmamAhmed12",
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-name"
  },
};

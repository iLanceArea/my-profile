export const profile = {
  name: "Lance Eleria",
  tagline: "2nd-year IT student at Asia Pacific College, Makati.",
  github: "https://github.com/iLanceArea",
};

export const hero = {
  eyebrow: "Asia Pacific College • BSIT Sophomore",
  slogan: "Code. Compete. Conquer.",
  intro:
    "2nd-year IT student at Asia Pacific College, Makati. I build responsive web apps with React, and I play to win.",
  photo: "", // PALITAN kung may litrato ka: ilagay sa public/images at isulat dito, hal. "images/me.jpg"
};

export const about = [
  "PALITAN: Ikuwento mo kung sino ka, ano ang gusto mong matutunan, at anong klaseng developer ang gusto mong maging.",
  "PALITAN: Isa o dalawang pangungusap tungkol sa hilig mo bukod sa coding.",
];

export const journey = [
  {
    id: 1,
    org: "Asia Pacific College",
    role: "BS Information Technology (Sophomore)",
    period: "20XX – Present",
    points: [
      "PALITAN: mga subject o project na ipinagmamalaki mo.",
      "PALITAN: org, event, o leadership role.",
    ],
  },
  {
    id: 2,
    org: "PALITAN: Org / Event / Internship",
    role: "PALITAN: Role mo",
    period: "20XX – 20XX",
    points: ["PALITAN: ano ang ginawa o natutunan mo."],
  },
];

export const projects = [
  {
    id: 1,
    title: "APC Shuttle Tracker",
    type: "Mobile App",
    date: "20XX",
    description: "PALITAN: maikling paliwanag kung ano ang ginagawa ng project at problema na nilulutas nito.",
    tech: ["React Native", "Firebase"],
    isCompleted: true,
    live: "",
    github: "",
  },
  {
    id: 2,
    title: "Makati Cafeteria Queue App",
    type: "Web App",
    date: "20XX",
    description: "PALITAN: maikling paliwanag kung ano ang ginagawa ng project at problema na nilulutas nito.",
    tech: ["React", "Node.js"],
    isCompleted: false,
    live: "",
    github: "",
  },
  {
    id: 3,
    title: "SoCIT Org Portal",
    type: "Website",
    date: "20XX",
    description: "PALITAN: maikling paliwanag kung ano ang ginagawa ng project at problema na nilulutas nito.",
    tech: ["React", "Sass"],
    isCompleted: true,
    live: "",
    github: "",
  },
];

// PALITAN ayon sa totoong alam mo. Group: Frontend, Backend, o Tools
export const skillList = [
  { name: "React", group: "Frontend" },
  { name: "JavaScript (ES6)", group: "Frontend" },
  { name: "HTML & CSS", group: "Frontend" },
  { name: "Sass", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "SQL", group: "Backend" },
  { name: "Git & GitHub", group: "Tools" },
  { name: "VS Code", group: "Tools" },
];
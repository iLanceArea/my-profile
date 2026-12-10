export const hero = {
  badge: "Open for OJT • Makati City", // PALITAN, o gawing "" para mawala
  greeting: "Welcome to my portfolio. I'm",
  role: "Student Developer",
  slogan: "Code. Compete. Conquer.",
  intro:
    "2nd-year IT student at Asia Pacific College, Makati. I build responsive web apps with React, and I play to win.",
  photo: "", // hal. "images/me.jpg" (ilagay ang file sa public/images)
  resume: "", // hal. "resume.pdf" (ilagay ang file sa public folder)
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
    image: "", // hal. "images/project1.png" (opsyonal)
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
    image: "",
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
    image: "",
    live: "",
    github: "",
  },
];

// PALITAN ayon sa totoong alam mo. Puwede kang gumawa ng sarili mong group.
export const skillList = [
  { name: "JavaScript (ES6)", group: "Languages" },
  { name: "SQL", group: "Languages" },
  { name: "React", group: "Frontend" },
  { name: "HTML & CSS", group: "Frontend" },
  { name: "Sass", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "Git & GitHub", group: "Tools" },
  { name: "VS Code", group: "Tools" },
];

// Lalabas lang ang card kapag may laman ang url. Ang GitHub ay kinukuha na sa profile.js.
export const extraProfiles = [
  { id: "linkedin", label: "LinkedIn", cta: "Connect", url: "" },
  { id: "facebook", label: "Facebook", cta: "Message", url: "" },
];
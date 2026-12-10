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
  "I am an eager learner with a strong interest in web development and continuously improving my technical skills. I aspire to become a Network Engineer, driven by my curiosity about networking technologies and my passion for learning new things in the field of Information Technology.",
];

export const journey = [
  {
    id: 1,
    org: "Asia Pacific College",
    role: "JPCS - APC Chapter Assistan Director Secretariat",
    period: "2025 – Present",
    points: [
      "Creating importnat documents and the behind the scene of the JPCS",
    ],
  },
  {
    id: 2,
    org: "National Certificate II Holder",
    role: "Specialized in Computer System Servicing",
    period: "2024 – 2028",
    points: ["Configuring router, modem, and fixing cabling. Mostly networking"],
  },
];

export const projects = [
  {
    id: 1,
    title: "APC Shuttle Tracker",
    type: "Mobile App",
    date: "2024",
    description: "APC Shuttle Tracker is a web application that lets Asia Pacific College students see the real-time location and schedule of campus shuttles. It helps commuters plan their trips and cut down waiting time. I built it to apply my web development skills to a practical, everyday problem for my school community",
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
    date: "2025",
    description: "APC Shuttle Tracker is a web application that lets Asia Pacific College students see the real-time location and schedule of campus shuttles. It helps commuters plan their trips and cut down waiting time. I built it to apply my web development skills to a practical, everyday problem for my school community.",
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
    date: "2025",
    description: "SoCIT Org Portal is a web platform for the School of Computing and Information Technologies (SoCIT) that centralizes student organization information in one place. It lets students browse organizations, stay updated on their activities, and connect with the communities they want to join. I built it to make organization management and student engagement simpler and more accessible",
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
  { id: "linkedin", label: "LinkedIn", cta: "Connect", url: "https://www.linkedin.com/in/lance-eleria-34a433378/" },
  { id: "facebook", label: "Facebook", cta: "Message", url: "https://www.facebook.com/share/193xCP66GB/" },
];
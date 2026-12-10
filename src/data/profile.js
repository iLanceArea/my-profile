export const profile = {
  name: "Lance Eleria",
  github: "https://github.com/iLanceArea",
};

// ES6 class
export class Achievement {
  constructor(id, title, category, year, description) {
    this.id = id;
    this.title = title;
    this.category = category;
    this.year = year;
    this.description = description;
  }
  label() {
    return `${this.title} (${this.year})`;
  }
}

// PALITAN ng totoong achievements mo. Public ito, kaya huwag maglagay ng hindi totoo.
export const achievements = [
  new Achievement(1, "PALITAN: Achievement #1", "Academics", 2025, "PALITAN: totoong detalye."),
  new Achievement(2, "PALITAN: Achievement #2", "Tech", 2025, "PALITAN: totoong detalye."),
  new Achievement(3, "PALITAN: Achievement #3", "Leadership", 2026, "PALITAN: totoong detalye."),
];

export const skills = ["React", "JavaScript (ES6)", "Sass", "HTML & CSS", "Git & GitHub"];

// Arrow function + ternary
export const byCategory = (list, category) =>
  category === "All" ? list : list.filter((item) => item.category === category);
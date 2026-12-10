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
  new Achievement(1, "With High Honors", "Academics", 2024, "Include at the Upper 10% of the batch"),
  new Achievement(2, "CSS( Computer Systems Servicing) Champion", "Tech", 2024, "A school division tournament where showcasing our talent about networking"),
  new Achievement(3, "Tech Husay Vice President", "Leadership", 2024, "One of the Founding Member of Tech Husay that lead my school into creating projects."),
];

export const skills = ["React", "JavaScript (ES6)", "Sass", "HTML & CSS", "Git & GitHub"];

// Arrow function + ternary
export const byCategory = (list, category) =>
  category === "All" ? list : list.filter((item) => item.category === category);
export const profile = {
  name: "Lance Eleria",
  tagline: "2nd-year IT student at Asia Pacific College, Makati.",
  github: "https://github.com/iLanceArea",
};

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

export const achievements = [
  new Achievement(1, "Division Chess Runner Up", 2023,),
  new Achievement(1, "NC II Holder (Computer System Servicing)", 2024,),
  new Achievement(2, "With High Honors", 2024,),
  new Achievement(3, "Secretariat Assistant Director", 2026, ),
];

export const skills = ["React", "JavaScript (ES6)", "Sass", "HTML & CSS", "Git & GitHub"];

export const byCategory = (list, category) =>
  category === "All" ? list : list.filter((item) => item.category === category);
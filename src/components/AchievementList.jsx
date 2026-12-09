import { useState } from "react";
import { achievements, byCategory } from "../data/profile";

// spread + Set: kumukuha ng unique categories mula sa data mo
const categories = ["All", ...new Set(achievements.map((a) => a.category))];

function AchievementList() {
  const [category, setCategory] = useState("All");
  const visible = byCategory(achievements, category);

  return (
    <section className="achievements">
      <h2>Achievements ({visible.length})</h2>

      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "active" : ""}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 && <p>Wala pang achievement sa category na ito.</p>}

      <div className="grid">
        {visible.map((a) => (
          <article key={a.id} className="card">
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <small>{a.label()}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AchievementList;
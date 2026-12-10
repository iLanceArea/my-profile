import { lazy, Suspense, useCallback, useMemo, useState, useTransition } from "react";
import AchievementList from "../components/AchievementList";
import Modal from "../components/Modal";
import ProjectCard from "../components/ProjectCard";
import Section from "../components/Section";
import StatBox from "../components/StatBox";
import withReveal from "../hoc/withReveal";
import { achievements, profile } from "../data/profile";
import { about, hero, journey, projects, skillList } from "../data/portfolio";

// Suspense: naglo-load lang ang Contact kapag kailangan na
const Contact = lazy(() => import("./Contact"));

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

function JourneyItem({ item, index }) {
  return (
    <article className="journey-item">
      <span className="num">{String(index + 1).padStart(2, "0")}</span>
      <h3>{item.org}</h3>
      <p className="role">{item.role}</p>
      <p className="period">{item.period}</p>
      <ul>
        {item.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </article>
  );
}

// HOC: nagbibigay ng reveal animation sa scroll
const RevealProjectCard = withReveal(ProjectCard);
const RevealJourneyItem = withReveal(JourneyItem);

const projectFilters = ["All", "Completed", "In progress"];
const skillGroups = ["All", ...new Set(skillList.map((s) => s.group))];

const Home = ({ name }) => {
  const [projectFilter, setProjectFilter] = useState("All");
  const [skillGroup, setSkillGroup] = useState("All");
  const [selected, setSelected] = useState(null);
  const [isPending, startTransition] = useTransition();

  const visibleProjects = useMemo(
    () =>
      projects.filter((p) => {
        if (projectFilter === "Completed") return p.isCompleted;
        if (projectFilter === "In progress") return !p.isCompleted;
        return true;
      }),
    [projectFilter]
  );

  const visibleSkills = useMemo(
    () => skillList.filter((s) => skillGroup === "All" || s.group === skillGroup),
    [skillGroup]
  );

  const handleSelect = useCallback((project) => setSelected(project), []);
  const handleClose = useCallback(() => setSelected(null), []);
  const changeProjectFilter = (f) => startTransition(() => setProjectFilter(f));

  return (
    <>
      {/* HERO */}
      <section id="home" className="hero">
        <div>
          {hero.photo && (
            <img
              className="avatar"
              src={`${import.meta.env.BASE_URL}${hero.photo}`}
              alt={`Portrait of ${name}`}
            />
          )}
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>
            Hi, I'm <span>{name}</span>
          </h1>
          <p className="slogan">{hero.slogan}</p>
          <p className="lead">{hero.intro}</p>
          <div className="hero-actions">
            <button className="btn" onClick={() => scrollToId("contact")}>
              Let's Connect
            </button>
            <button className="btn ghost" onClick={() => scrollToId("projects")}>
              View Projects
            </button>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="stats">
          <StatBox label="Year level" value="2nd" highlight />
          <StatBox label="Projects" value={projects.length} />
          <StatBox label="Achievements" value={achievements.length} />
          <StatBox label="Skills" value={skillList.length} />
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" eyebrow="Behind the code" title="About Me">
        <div className="about">
          {about.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>

      {/* JOURNEY */}
      <Section id="journey" eyebrow="Education & experience" title="My Journey">
        <div className="timeline">
          {journey.map((item, i) => (
            <RevealJourneyItem key={item.id} item={item} index={i} />
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" eyebrow="What I've built" title="Projects Showcase">
        <div className="filters">
          {projectFilters.map((f) => (
            <button
              key={f}
              className={f === projectFilter ? "active" : ""}
              onClick={() => changeProjectFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className={`grid projects-grid ${isPending ? "pending" : ""}`}>
          {visibleProjects.map((p) => (
            <RevealProjectCard key={p.id} project={p} onSelect={handleSelect} />
          ))}
        </div>
        {visibleProjects.length === 0 && (
          <p className="muted">Wala pang project sa filter na ito.</p>
        )}
      </Section>

      {/* SKILLS */}
      <Section id="skills" eyebrow="Core expertise" title="Technical Skills">
        <div className="filters">
          {skillGroups.map((g) => (
            <button
              key={g}
              className={g === skillGroup ? "active" : ""}
              onClick={() => setSkillGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>
        <ul className="chips big">
          {visibleSkills.map((s) => (
            <li key={s.name}>{s.name}</li>
          ))}
        </ul>
      </Section>

      {/* ACHIEVEMENTS (galing sa profile.js mo) */}
      <div id="achievements">
        <AchievementList />
      </div>

      {/* CONTACT */}
      <div id="contact">
        <Suspense fallback={<p className="loading">Loading contact...</p>}>
          <Contact />
        </Suspense>
      </div>

      {/* PORTAL MODAL para sa project details */}
      <Modal isOpen={!!selected} onClose={handleClose} projectTitle={selected?.title}>
        {selected && (
          <>
            <p>{selected.description}</p>
            <ul className="chips">
              {selected.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="muted">
              {selected.type} • {selected.date} •{" "}
              {selected.isCompleted ? "Completed" : "In progress"}
            </p>
          </>
        )}
      </Modal>
    </>
  );
};

export default Home;
function ProjectCard({ project, onSelect }) {
  const { title, type, date, description, tech, isCompleted, live, github } = project;

  return (
    <article className="project-card">
      <div className="project-meta">
        <span className="tag">{type}</span>
        <span className="date">{date}</span>
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <ul className="chips">
        {tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="card-actions">
        <button className="btn small" onClick={() => onSelect(project)}>
          Details
        </button>
        {live && (
          <a className="btn small ghost" href={live} target="_blank" rel="noreferrer">
            Live
          </a>
        )}
        {github && (
          <a className="btn small ghost" href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
        <span className={`status ${isCompleted ? "done" : "wip"}`}>
          {isCompleted ? "Completed" : "In progress"}
        </span>
      </div>
    </article>
  );
}

export default ProjectCard;
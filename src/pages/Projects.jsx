import React from 'react';

const Projects = ({ filteredProjects, isPending, onFilter, ProjectCardComponent, onSelect }) => (
  <>
    <h1 style={{ marginBottom: '1rem' }}>Projects</h1>
    <div style={{ marginBottom: '1rem', display: 'flex', gap: '10px', alignItems: 'center' }}>
      <button onClick={() => onFilter('ALL')}>All Projects</button>
      <button className="ghost" onClick={() => onFilter('COMPLETED')}>Completed Only</button>
      {isPending && <span>Filtering...</span>}
    </div>

    {/* React Lists using .map() */}
    <div className="project-grid">
      {filteredProjects.map((proj) => (
        <ProjectCardComponent key={proj.id} {...proj} onSelect={onSelect} />
      ))}
    </div>
  </>
);

export default Projects;

import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  // CSS-in-JS Object
  const cardStyle = {
    border: '1px solid var(--border)',
    borderLeft: `6px solid ${isCompleted ? '#e2012d' : '#f2a900'}`, // Ternary Operator
    borderRadius: '4px',
    padding: '1.2rem',
    backgroundColor: 'var(--card)',
    color: 'var(--text)',
  };

  // JSX If Statement (handled via variable before return)
  let statusBadge;
  if (isCompleted) {
    statusBadge = <span style={{ color: '#e2012d', fontWeight: 'bold' }}>✓ Completed</span>;
  } else {
    statusBadge = <span style={{ color: '#f2a900', fontWeight: 'bold' }}>⏳ Ongoing Project</span>;
  }

  return (
    <div style={cardStyle}>
      <h3>{title}</h3> {/* JSX Expression */}
      <p><small>Subject: {course}</small></p>
      <p>Tech: {techStack.join(', ')}</p>
      <div style={{ margin: '10px 0' }}>{statusBadge}</div>

      {/* React Events */}
      <button onClick={() => onSelect(title)}>View Details</button>
    </div>
  );
};

export default ProjectCard;

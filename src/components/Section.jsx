// Reusable na wrapper gamit ang props at children
function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  );
}

export default Section;
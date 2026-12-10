import styled from "styled-components";

// CSS-in-JS: asul na theme, sumusunod sa Light/Dark mode
const Box = styled.div`
  padding: 1rem;
  border-radius: 16px;
  text-align: center;
  backdrop-filter: blur(10px);
  border: 1px solid ${(p) => (p.$highlight ? "transparent" : "var(--border)")};
  background: ${(p) =>
    p.$highlight ? "linear-gradient(135deg, #0284c7, #0891b2)" : "var(--card)"};
  color: ${(p) => (p.$highlight ? "#fff" : "var(--text)")};
  transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--accent-2);
    box-shadow: 0 10px 28px rgba(34, 211, 238, 0.25);
  }
`;

const Value = styled.strong`
  display: block;
  font-size: 1.6rem;
  color: ${(p) => (p.$highlight ? "#fff" : "var(--accent-2)")};
`;

const Label = styled.small`
  display: block;
  opacity: 0.85;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

function StatBox({ label, value, highlight = false }) {
  return (
    <Box $highlight={highlight}>
      <Value $highlight={highlight}>{value}</Value>
      <Label>{label}</Label>
    </Box>
  );
}

export default StatBox;
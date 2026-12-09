import styled from "styled-components";

// Ang styles ay nakasulat sa JavaScript at may props
const Box = styled.div`
  padding: 1rem;
  border: 1px solid #e4002b;
  background: ${(props) => (props.$highlight ? "#e4002b" : "transparent")};
  color: ${(props) => (props.$highlight ? "#fff" : "inherit")};
  text-align: center;
`;

const Label = styled.small`
  display: block;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const Value = styled.strong`
  font-size: 1.5rem;
`;

function StatBox({ label, value, highlight = false }) {
  return (
    <Box $highlight={highlight}>
      <Value>{value}</Value>
      <Label>{label}</Label>
    </Box>
  );
}

export default StatBox;
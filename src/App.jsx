import { Suspense, lazy, useContext, useEffect } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import { profile } from "./data/profile";
import Header from "./components/Header";
import ParticleBackground from "./components/ParticleBackground";
import Home from "./pages/Home";
import "./styles/global.css";
import "./styles/variables.scss";
import "./styles/sections.scss";

const Gallery = lazy(() => import("./pages/Gallery"));

const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext); // useContext

  // useEffect: title at light/dark class sa <body>
  useEffect(() => {
    document.title = `${profile.name} | Portfolio`;
    document.body.classList.toggle("dark", state.darkMode);
  }, [state.darkMode]);

  return (
    <>
      <ParticleBackground dark={state.darkMode} />
      <Header
        name={profile.name}
        darkMode={state.darkMode}
        onToggle={() => dispatch({ type: "TOGGLE_THEME" })}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home name={profile.name} />} />
          <Route
            path="/gallery"
            element={
              <Suspense fallback={<p className="loading">Loading Gallery...</p>}>
                <Gallery />
              </Suspense>
            }
          />
          <Route path="*" element={<p className="loading">Page not found.</p>} />
        </Routes>
      </main>

      <footer className="footer">
        <p>
          <strong>{profile.name}</strong> • Asia Pacific College, Makati City
        </p>
        <p>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>{" "}
          • © {new Date().getFullYear()}
        </p>
      </footer>
    </>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
import { profile } from "./data/profile";
import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import Home from './pages/Home';
import Projects from './pages/Projects';
import withLogger from './hoc/withLogger';
import './styles/global.css';
import './styles/variables.scss';

const NAME = 'Lance Eleria'; 

// React Suspense (Lazy loading the Contact Form)
const ContactForm = lazy(() => import('./components/ContactForm'));

// Wrapping ProjectCard with our HOC
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

// Sample projects (replace with your own)
const projects = [
  { id: 1, title: 'APC Shuttle Tracker', course: 'MOBPROG', techStack: ['React Native', 'Firebase'], isCompleted: true },
  { id: 2, title: 'Makati Cafeteria Queue App', course: 'WEBPROG', techStack: ['React', 'Node.js'], isCompleted: false },
  { id: 3, title: 'SoCIT Org Portal', course: 'SYSARCH', techStack: ['React', 'Sass'], isCompleted: true },
];

const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext); // useContext
  const [selectedProject, setSelectedProject] = useState(null); // useState
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition(); // React Transitions

  // useEffect Hook (title + light/dark class on <body>)
  useEffect(() => {
    document.title = state.darkMode ? 'Portfolio (Dark)' : 'Portfolio (Light)';
    document.body.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  // useMemo Hook (Caches filtered list calculation)
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => (filter === 'ALL' ? true : p.isCompleted));
  }, [filter]);

  // useCallback Hook (Memoizes event handler)
  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  // useTransition for non-urgent UI filter updates
  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <LegacyBadge />
      <Header name={NAME} darkMode={state.darkMode} onToggle={() => dispatch({ type: 'TOGGLE_THEME' })} />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home name={NAME} />} />
          <Route
            path="/projects"
            element={
              <Projects
                filteredProjects={filteredProjects}
                isPending={isPending}
                onFilter={handleFilterChange}
                ProjectCardComponent={LoggedProjectCard}
                onSelect={handleSelectProject}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<div>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

      {/* React Portal Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
      />
    </div>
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

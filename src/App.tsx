import { Hero } from './components/Hero';
import { ProjectGrid } from './components/ProjectGrid';
import { Experience } from './components/Experience';

function App() {
  return (
    <>
      <nav className="nav-container container">
        <a href="#" className="logo">Arpan Baidya</a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#experience">Experience</a></li>
        </ul>
      </nav>

      <main>
        <Hero />
        <ProjectGrid />
        <Experience />
      </main>

      <footer className="container" style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
        <p>© {new Date().getFullYear()} Arpan Baidya. Built with React & Vanilla CSS.</p>
      </footer>
    </>
  );
}

export default App;

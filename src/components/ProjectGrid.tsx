import React from 'react';
import { ExternalLink } from 'lucide-react';
import crowdImage from '../assets/crowd.png';
import atsImage from '../assets/ats.jpeg';
import stockImage from '../assets/stock.png';
import './ProjectGrid.css';

interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  live?: string;
  deviceType: 'laptop' | 'mobile' | 'both';
  metrics?: string;
}

const projects: Project[] = [
  {
    id: 'crowd-ai',
    title: 'Crowd AI: Crowd Management',
    description: 'AI-powered crowd management system detecting and predicting movement in real-time. Processed live CCTV feeds for person detection, built a React dashboard for visualization and Twilio alerts.',
    techStack: ['YOLOv8', 'LSTM', 'DeepSORT', 'SQLite3', 'Twilio', 'React'],
    github: 'https://github.com/Abir2307/Binary_Brains',
    deviceType: 'laptop',
    metrics: 'Achieved >90% detection accuracy'
  },
  {
    id: 'stock-market',
    title: 'Stock Market Analysis',
    description: 'Machine learning-based stock prediction system utilizing LSTM models. Engineered a personalized analytics engine with tailored investment suggestions.',
    techStack: ['Python', 'LSTM', 'Matplotlib', 'Pandas', 'TensorFlow'],
    deviceType: 'mobile',
    metrics: 'Reduced prediction latency by 40%'
  },
  {
    id: 'resume-radar',
    title: 'ResumeRadar: AI Analyzer',
    description: 'Modern, full-stack Tracking System for recruiters. Screens candidates, tracks pipelines, and calculates keyword match destiny against job descriptions securely offline.',
    techStack: ['REST APIs', 'React', 'Node.js', 'Express', 'PDF Parse'],
    live: 'https://resume-radar-9lil.vercel.app/',
    deviceType: 'laptop'
  }
];

export const ProjectGrid: React.FC = () => {
  return (
    <section className="projects-section container" id="work">
      <div className="section-header">
        <h2>Featured Work</h2>
        <p>Selected projects showcasing my expertise in full-stack development and AI.</p>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <div className={`project-card glass-panel glow-border ${index === 0 ? 'featured' : ''}`} key={project.id}>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              
              {project.metrics && (
                <div className="metrics-badge">
                  ✨ {project.metrics}
                </div>
              )}

              <div className="tech-stack">
                {project.techStack.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="link-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg> Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="link-btn primary">
                    <ExternalLink size={18} /> Live Demo
                  </a>
                )}
              </div>
            </div>

            <div className="project-visual">
              {project.deviceType === 'laptop' ? (
                <div className="device-laptop-frame">
                  <div className="screen">
                     {project.id === 'crowd-ai' ? (
                        <img src={crowdImage} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                     ) : project.id === 'resume-radar' ? (
                        <img src={atsImage} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                     ) : project.id === 'stock-market' ? (
                        <img src={stockImage} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                     ) : (
                        <div className="mockup-content">
                           <div className="mockup-header"></div>
                           <div className="mockup-body">
                              <div className="mockup-sidebar"></div>
                              <div className="mockup-main"></div>
                           </div>
                        </div>
                     )}
                  </div>
                  <div className="base">
                    <div className="notch"></div>
                  </div>
                </div>
              ) : (
                <div className="device-mobile-frame">
                  <div className="screen">
                     {project.id === 'stock-market' ? (
                        <img src={stockImage} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                     ) : (
                        <div className="mockup-mobile-content">
                           <div className="mobile-header"></div>
                           <div className="mobile-card"></div>
                           <div className="mobile-card"></div>
                           <div className="mobile-card"></div>
                        </div>
                     )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

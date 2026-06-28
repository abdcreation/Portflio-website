import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import './Experience.css';

export const Experience: React.FC = () => {
  return (
    <section className="experience-section container" id="experience">
      <div className="section-header">
        <h2>Experience & Education</h2>
        <p>My professional journey and academic background.</p>
      </div>

      <div className="timeline-container">
        <div className="timeline-col">
          <div className="timeline-header">
            <Briefcase className="timeline-icon" size={24} />
            <h3>Experience</h3>
          </div>
          
          <div className="timeline">
            <div className="timeline-item glass-panel glow-border">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Software Engineer Intern</h4>
                <div className="timeline-meta">Infomaticae Technology Private Limited • Remote</div>
                <p>
                  Developed and maintained responsive web interfaces using React.js and TypeScript. 
                  Implemented features, resolved defects, and improved application performance and user experience 
                  through code optimization in an Agile environment.
                </p>
                <div className="tech-stack-small">
                  <span>React.js</span>
                  <span>Node.js</span>
                  <span>TypeScript</span>
                  <span>FastAPI</span>
                  <span>Docker</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="timeline-col">
          <div className="timeline-header">
            <GraduationCap className="timeline-icon" size={24} />
            <h3>Education & Honors</h3>
          </div>
          
          <div className="timeline">
            <div className="timeline-item glass-panel glow-border">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>B.Tech in Computer Science & Engineering</h4>
                <div className="timeline-meta">RCCIIT, Kolkata • Oct 2022 - June 2026</div>
                <p>Currently pursuing Bachelor in Technology. Current CGPA: 7.58.</p>
              </div>
            </div>

            <div className="timeline-item glass-panel glow-border mt-4">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Awards & Certifications</h4>
                <ul className="honors-list">
                  <li><strong>Smart Bengal Hackathon (SBH) Finalist</strong> for an AI-powered legal platform.</li>
                  <li><strong>Top 10 Team</strong> in Unstop Igniteverse Hackathon.</li>
                  <li><strong>Postman API</strong> Fundamental Student Expert.</li>
                  <li><strong>LeetCode:</strong> Demonstrated expertise in C, SQL, and DSA (50+ problems).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

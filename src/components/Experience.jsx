import React from 'react';
import { misExperiencias } from '../data/experiencia';
import "../assets/css/Experiencia.css";

export default function Experience() {

  return (
   <section className="experience-section py-5 " id="experiencia">
      <h2 className="projects-title text-center mb-5 fw-bold">EXPERIENCIA LABORAL</h2>
      <div className="timeline-container">
        {misExperiencias.map((exp, index) => (
          <div key={exp.id} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">{exp.periodo}</span>
              <h3 className="timeline-title">{exp.cargo}</h3>
              <h4 className="timeline-company">{exp.empresa}</h4>
              <ul className="timeline-list">
                {exp.logros.map((logro, i) => (
                  <li key={i}>{logro}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
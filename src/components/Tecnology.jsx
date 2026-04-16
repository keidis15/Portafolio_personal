import React from "react";
// Importaciones de Font Awesome (fa)
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";

// Importaciones de Simple Icons (si)
import {
  SiJavascript,
  SiBootstrap,
  SiFirebase,
  SiExpress,
  SiPostgresql,
} from "react-icons/si";

import { MdSecurity } from "react-icons/md";

export default function Tecnology() {
  return (
    <div className="tech-stack-container mt-5">
      <h3 className="text-center  tech-title  my-5 fw-bold">
        Tecnologías & Herramientas
      </h3>
      <div className="d-flex flex-wrap justify-content-center  gap-4 tech-icons">
        <div className="tech-item">
          <FaReact title="React" /> <span>React</span>
        </div>
        <div className="tech-item">
          <SiJavascript title="JavaScript" /> <span>JavaScript</span>
        </div>
        <div className="tech-item">
          <FaHtml5 title="HTML5" /> <span>HTML5</span>
        </div>
        <div className="tech-item">
          <FaCss3Alt title="CSS3" /> <span>CSS3</span>
        </div>
        <div className="tech-item">
          <SiBootstrap title="Bootstrap" /> <span>Bootstrap</span>
        </div>
      </div>
      <div className="d-flex flex-wrap justify-content-center  gap-4 tech-icons">
        <div className="tech-item">
          <FaNodeJs title="Node.js" /> <span>Node.js</span>
        </div>
        <div className="tech-item">
          <SiExpress title="Express.js" /> <span>Express</span>
        </div>
        <div className="tech-item">
          <SiPostgresql title="PostgreSQL" /> <span>SQL</span>
        </div>
        <div className="tech-item">
          <SiFirebase title="Firebase" /> <span>Firebase</span>
        </div>
        <div className="tech-item">
          <FaGitAlt title="Git" /> <span>Git</span>
        </div>

        <div className="tech-item">
          <MdSecurity title="Security" /> <span>Seguridad</span>
        </div>
      </div>
    </div>
  );
}

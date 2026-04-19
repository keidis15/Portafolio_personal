import React from "react";
import "../assets/css/Projects.css";
import imgBiblioteca from "../assets/imgs/app-biblioteca-react.jpg";
import responsive from "../assets/imgs/responsive2.jpg";
import videoGluten from "../assets/video/videoPortafolio.mp4";
import { useState } from "react";
import { Modal, Button } from "react-bootstrap";

export default function Projects() {
  const [show, setShow] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleClose = () => setShow(false);
  const handleShow = (proy) => {
    setSelectedProject(proy);
    setShow(true);
  };

  const misProyectos = [
    {
      id: 1,
      titulo: "React Digital Library Explorer",
      rol: "Software Developer & API Specialist",
      desc: "Aplicación desarrollada con React que consume una API REST para búsqueda de libros en tiempo real.",
      impacto:
        "Logré una integración impecable con APIs REST, manejando estados complejos para ofrecer búsquedas instantáneas y fluidas. Optimicé el rendimiento utilizando Vite y técnicas de renderizado eficiente.",
      keywords: ["API Integration", "React Hooks", "Vite", "Rendimiento Web"],
      imagen: imgBiblioteca,
      technologies: ["React", "API REST", "CSS Modules", "Vite"],
      link: "https://keidis15.github.io/react-biblioteca-api.github.io//",
      repositorio: "https://github.com/keidis15/react-biblioteca-api.github.io",
    },
    {
      id: 2,
      titulo: "SkillSync",
      rol: "Full Stack Developer (End-to-End)",
      desc: "Plataforma Full Stack diseñada para compartir recursos y sesiones de estudio de manera colaborativa.",
      impacto:
        "Diseñé una arquitectura robusta gestionando desde la base de datos en PostgreSQL hasta la autenticación personalizada. Implementé sistemas de seguridad para proteger el contenido colaborativo.",
      keywords: [
        "Arquitectura Full Stack",
        "PostgreSQL",
        "Auth Systems",
        "Escalabilidad",
      ],
      imagen: responsive,
      technologies: ["Node.js", "Express", "React", "PostgreSQL", "Auth"],
      link: "https://skill-sync-self-zeta.vercel.app",
      repositorio: "https://github.com/keidis15/SkillSync",
    },
    {
      id: 3,
      titulo: "Gluten Free Market",
      rol: "Lead Frontend Developer & UI Designer",
      desc: "E-commerce especializado en productos sin gluten, resolviendo la falta de plataformas inclusivas.",
      impacto:
        "Lideré el desarrollo de la interfaz priorizando la accesibilidad. Implementé una arquitectura de componentes reutilizables y aseguré la integridad de la plataforma mediante prácticas de ciberseguridad.",
      keywords: [
        "Liderazgo Frontend",
        "E-commerce UI",
        "Accesibilidad",
        "Ciberseguridad",
      ],
      video: videoGluten,
      technologies: [
        "JavaScript",
        "React",
        "E-commerce",
        "Ciberseguridad",
        "UX/UI",
      ],
      link: "https://glutenfree-market-l8mc.onrender.com/",
      repositorio: "https://github.com/keidis15/GlutenFree-Market",
    },
  ];

  return (
    <section id="proyectos" className="projects-section">
      <h2 className="projects-title text-center mb-5 fw-bold">PROYECTOS</h2>
      <div className="projects-grid">
        {misProyectos.map((proy) => (
          <div
            key={proy.id}
            className="project-card no-image"
            onClick={() => handleShow(proy)}
          >
            <div>
              <h3>{proy.titulo}</h3>
              <div className="project-tech-stack">
                {proy.technologies.map((tech, i) => (
                  <span key={i} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="project-description-short">
                {proy.desc.substring(0, 120)}...
              </p>
            </div>
            <button className="btn-ver-detalles">Explorar Proyecto →</button>
          </div>
        ))}
      </div>

      {selectedProject && (
        <Modal
          show={show}
          onHide={handleClose}
          centered
          className="project-modal"
        >
          <Modal.Header
            closeButton
            className="border-purple text-white justify-content-between align-items-center px-4 py-3"
          >
            <Modal.Title className="fw-bold">
              {selectedProject.titulo}
            </Modal.Title>
            <div className="d-flex gap-3 align-items-center mx-2">
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="btn-project"
              >
                SITIO EN VIVO
              </a>
              <a
                href={selectedProject.repositorio}
                target="_blank"
                rel="noreferrer"
                className="btn-project"
              >
                CÓDIGO EN GITHUB
              </a>
            </div>
          </Modal.Header>

          <Modal.Body className="p-0">
            <div className="modal-media-container">
              {selectedProject.video ? (
                <video
                  src={selectedProject.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <img
                  src={selectedProject.imagen}
                  alt={selectedProject.titulo}
                />
              )}
            </div>

            <div className="modal-info-scroll text-white p-4">
              {/* SECCIÓN DE ROL */}
              <div className="mb-4">
                <h5 className="text-purple-light fw-bold">Mi Rol</h5>
                <p className="text-secondary">{selectedProject.rol}</p>
              </div>

              {/* SECCIÓN DE IMPACTO */}
              <div className="mb-4">
                <h5 className="text-purple-light fw-bold">
                  Impacto y Soluciones
                </h5>
                <p className="text-secondary">{selectedProject.impacto}</p>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      )}
    </section>
  );
}

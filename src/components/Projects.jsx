import React from "react";
import "../assets/css/Projects.css";
import imgBiblioteca from "../assets/imgs/app-biblioteca-react.jpg";
import responsive from "../assets/imgs/responsive2.jpg";
import videoGluten from "../assets/video/videoPortafolio.mp4";

export default function Projects() {
  const misProyectos = [
    {
      id: 1,
      titulo: "React Digital Library Explorer",
      desc: "Aplicación desarrollada con React que consume una API REST para búsqueda de libros en tiempo real.",
      imagen: imgBiblioteca,
      link: "https://keidis15.github.io/react-biblioteca-api.github.io//",
      repositorio: "https://github.com/keidis15/react-biblioteca-api.github.io",
    },
    {
      id: 2,
      titulo: "SkillSync",
      desc: "SkillSync es una aplicación Full Stack diseñada para que desarrolladores y estudiantes compartan recursos, guías y sesiones de estudio de manera organizada y colaborativa.",
      imagen: responsive,
      link: "https://skill-sync-self-zeta.vercel.app ",
      repositorio: "https://github.com/keidis15/SkillSync",
    },
    {
      id: 3,
      titulo: "Gluten Free Market",
      desc: "Este proyecto se encarga de resolver el problema de la falta de una plataforma de comercio electrónico que permita a los usuarios comprar productos sin gluten.",
      video: videoGluten,
      imagen: "https://via.placeholder.com/400x250",
      link: "https://glutenfree-market-l8mc.onrender.com/",
      repositorio: "https://github.com/keidis15/GlutenFree-Market",
    },
  ];

  return (
    <section className="projects-section ">
      <h2 className="projects-title text-center mb-5 fw-bold">PROYECTOS</h2>
      <div className="projects-grid">
        {misProyectos.map((proy) => (
          <div key={proy.id} className="project-card">
            <div className="project-img-container">
              {proy.video ? (
                <video
                  src={proy.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="project-video-element"
                />
              ) : (
                <img src={proy.imagen} alt={proy.titulo} />
              )}
            </div>
            <div className="project-info">
              <h3>{proy.titulo}</h3>
              <p className="project-description">{proy.desc}</p>
              {/* El botón ahora es un enlace real */}
              <div className="project-links">
                <a
                  href={proy.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-project"
                >
                  Ver Proyecto
                </a>
                <a
                  href={proy.repositorio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-project"
                >
                  Github
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

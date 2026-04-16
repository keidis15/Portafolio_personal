import fotoHero from "../assets/imgs/img-hero.png";
import Projects from "./Projects";
import Contact from "./Contact";
import Tecnology from "./Tecnology.jsx";
import Experience from "./Experience";

export default function Hero() {
  return (
    <>
      <section className="hero-container">
        <img src={fotoHero} className="hero-img" alt="Foto" />
        <div className="hero-text p-3">
          <h1 className="title fw-bold ">
            Hola, <br /> Soy Keidis
          </h1>
          <p className="fw-light">
            Desarrolladora Fullstack & Diseñadora UI. Especializada en el
            ecosistema JavaScript (React/Node). Apasionada por la tecnología, el
            aprendizaje constante y la seguridad informática.
          </p>

          <p className=" extra-text fw-light">
            Como desarrolladora web, creo que la magia ocurre donde el diseño se
            encuentra con el código. Manejo el stack completo (React, Node.js,
            SQL), lo que me permite tener una visión global de cada proyecto. Me
            apasiona transformar ideas complejas en experiencias de usuario
            intuitivas. Mi curiosidad nata me ha llevado a ser autodidacta y
            ahora a comenzar a estudiar un Técnico en Ciberseguridad, aportando
            una capa extra de valor y protección a cada línea de código que
            escribo.
          </p>
        </div>
      </section>
      <section>
        <Experience/>
        <Projects />
        <Tecnology />
        <Contact />
      </section>
    </>
  );
}

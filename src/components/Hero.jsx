import fotoHero from "../assets/imgs/img-hero.png";
import Projects from "./Projects";
import Experience from "./Experience";

export default function Hero() {
  return (
    <>
      <section className="hero-container" id="hero">
        <img src={fotoHero} className="hero-img" alt="Foto" />
        <div className="hero-text p-3">
          <h1 className="title fw-bold ">
            Hola, <br /> Soy Keidis
          </h1>
          <p className=" extra-text fw-light">
            Soy una desarrolladora apasionada por construir soluciones digitales
            que no solo sean visualmente atractivas, sino técnicamente robustas
            y seguras. Con más de 3 años de experiencia como Full Stack
            Developer y Tester QA, me especializo en el ecosistema de React y
            Node.js.
          </p>
          <p>Mi enfoque va más allá de escribir código; se trata de
            garantizar la calidad y la integridad de cada proyecto. Gracias a mi
            formación en Ciberseguridad y Metodologías Ágiles, lidero
            desarrollos de principio a fin (E2E), transformando requisitos de
            negocio complejos en arquitecturas escalables y centradas en el
            usuario.He colaborado en la optimización de plataformas y en la
            detección de vulnerabilidades críticas, asegurando que cada
            lanzamiento cumpla con los más altos estándares de rendimiento y
            estabilidad. Mi objetivo es siempre el mismo: crear tecnología que
            genere impacto real y confianza en el usuario final.</p>
        </div>
      </section>
    </>
  );
}

import { Navbar, Nav, Container } from "react-bootstrap";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

export default function NavBar() {
  return (
    <Navbar expand="lg" variant="dark" className="navBar active" fixed="top">
      <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto nav-item-custom">
            <Nav.Link href="#hero">Acerca de Mi</Nav.Link>

            <Nav.Link href="#experiencia">Experiencia</Nav.Link>

            <Nav.Link href="#proyectos">Proyectos</Nav.Link>
            <Nav.Link href="https://www.linkedin.com/in/keidis-stefania-suarez-ch-157a51280"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </Nav.Link>
            <Nav.Link href="https://github.com/keidis15"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </Nav.Link>
            <Nav.Link
              href="mailto:keidissuarez16@gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              Correo
            </Nav.Link>

          </Nav>


          <Nav>
            <Nav.Link
              href="/keidisSuarez.CV.pdf"
              download="keidisSuarez.CV.pdf"
              className="btn-cv"
            >
              Descargar CV
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

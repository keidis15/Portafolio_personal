import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from 'react-router-dom';

export default function navBar() {
  return (
    <Navbar expand="lg" variant="dark" className="navBar active">
      <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav " />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto nav-item-custom">
            <Nav.Link as={NavLink} to="/hero">
              Acerca de Mi
            </Nav.Link>
             <Nav.Link as={NavLink} to="/experiencia">
              Experiencia
            </Nav.Link>
            <Nav.Link as={NavLink} to="/projects">
              Proyectos
            </Nav.Link>
            <Nav.Link as={NavLink} to="/tecnology">
              Tecnologia y Herramientas
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contacts">
              Contactos
            </Nav.Link>
          </Nav>

          <Nav>
            <Nav.Link href="/keidisSuarezCV.pdf" download="keidisSuarezCV.pdf" className="btn-cv">
              Descargar CV
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

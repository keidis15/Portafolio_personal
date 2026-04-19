import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";

function App() {
  return (
    <Router>
      <Navbar />

      {/* El fondo global se aplica aquí */}
      <div className="content-wrapper">
        {/* Renderizamos todo uno tras otro */}
        <Hero />

        <div className="container">
          {/* Secciones integradas en el mismo scroll */}
          <Experience />

          <div className="section-divider"></div>

          <Projects />
        </div>
      </div>
    </Router>
  );
}

export default App;

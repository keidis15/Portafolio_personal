import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar.jsx";
import Hero from "./components/hero.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Tecnology from "./components/Tecnology.jsx";
import Experience from "./components/Experience.jsx";
import { Footer } from "./components/Footer.jsx";

function App() {
  return (
    <Router>
      <Navbar />

      <div className="content-wrapper">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/hero" element={<Hero />} />
          <Route path="/experiencia" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tecnology" element={<Tecnology />} />
          <Route path="/contacts" element={<Contact />} />
          <Route path="*" element={<Hero />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;

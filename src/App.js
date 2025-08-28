import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from "./components/hero/hero";
import NavBar from "./components/navigation/navBar";
import About from "./components/about/about";
import Projects from "./components/projects/projects";
import Skills from "./components/Skills/Skills";
function App() {
  return (
    <>
      <Router>
        <NavBar />

        <div id="home">
          <Hero />
        </div>
        <div id="about" className="vh-100">
          <About />
        </div>
        <div id="projects" className="vh-100">

          <Projects />
        </div>
        <div id="skills" className="vh-100">

          <Skills />
        </div>

      </Router>
    </>
  );
}

export default App;

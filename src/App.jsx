import { useState } from "react";

import Home from "./home.jsx";
import About from "./about.jsx";
import Contact from "./contact";
import Projects from "./projects";
import Services from "./services";

function App() {
  const [page, setPage] = useState("home");
  return (
    <div className="mainContainer">
      <nav className="Navbar">
        <h2>SA</h2>
        <div className="NavButtons">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("services")}>Services</button>
          <button onClick={() => setPage("projects")}>Projects</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>
      <div className="mainContent">
        {page === "home" && <Home />}
        {page === "about" && <About />}
        {page === "services" && <Services />}
        {page === "projects" && <Projects />}
        {page === "contact" && <Contact />}
      </div>
      <footer>
        <p>Coppyright &copy; 2026 Shahzeb Ahmad</p>
      </footer>
    </div>
  );
}
export default App;

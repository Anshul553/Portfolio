import React from "react";
import "./App.css";

function Header() {
  return (
    <header>
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
      <section id="home" className="hero">
        <img src="/avatar.jpg" alt="Your Avatar" className="avatar" />
        <h1>Hello, I'm Anshul</h1>
        <p>Passionate Web Developer | BCA 3rd Year</p>
      </section>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <p>
        I am a passionate web developer with skills in HTML, CSS, JavaScript,
        React, and backend technologies. Currently pursuing BCA (3rd Year).
      </p>
      <div className="skills">
        <p>React</p>
        <div className="bar"><span style={{ width: "80%" }}></span></div>
        <p>JavaScript</p>
        <div className="bar"><span style={{ width: "70%" }}></span></div>
        <p>HTML & CSS</p>
        <div className="bar"><span style={{ width: "90%" }}></span></div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-card">
        <h3>Smart Task Manager</h3>
        <p>Web app with add/delete/repeat tasks functionality.</p>
        <span>HTML, CSS, JavaScript</span>
      </div>
      <div className="project-card">
        <h3>Portfolio Website</h3>
        <p>Responsive portfolio built using React and modern CSS.</p>
        <span>React, CSS</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact</h2>
      <p>
        Email: <a href="mailto:youremail@example.com">youremail@example.com</a>
      </p>
      <p>
        Phone: <a href="tel:+911234567890">+91 1234567890</a>
      </p>
      <button>Get in Touch</button>
    </section>
  );
}

function App() {
  return (
    <div className="App">
      <Header />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;



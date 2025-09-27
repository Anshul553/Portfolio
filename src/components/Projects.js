import React from "react";

function Projects() {
  const projects = [
    { title: "Portfolio Website", description: "A personal portfolio built with ReactJS." },
    { title: "Instagram Clone", description: "A simple clone of Instagram using ReactJS components." }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      {projects.map((project, index) => (
        <div key={index} className="project-card">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;

import React from "react";
import "./Projects.css";
import project1 from "../../Assets/image copy 2.png";
import project2 from "../../Assets/image copy 5.png";
import project3 from "../../Assets/image.png";

const Projects = () => {
  return (
    <section id="projects">
      <h5>My Recent Work</h5>
      <h2>Projects</h2>

      <div className="container projects_container">
        {/* ===== Project 1 ===== */}
        <article className="project_item">
          <div className="project_image">
            <img src={project1} alt="Project 1" />
          </div>
          <h3>Personal Portfolio Website</h3>
          <p>
            A responsive portfolio website built using React and CSS to showcase
            my skills and projects.
          </p>
          <div className="project_cta">
            <a
              href="https://github.com/ranashilpa022-dot/portfolio-website"
              className="btn"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://ranashilpa022-dot.github.io/portfolio-website"
              className="btn btn-primary"
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>
          </div>
        </article>

        {/* ===== Project 2 ===== */}
        <article className="project_item">
          <div className="project_image">
            <img src={project2} alt="Project 2" />
          </div>
          <h3>Age Calculator</h3>
          <p>
            React-based Age Calculator with responsive design, form validation, 
            and GitHub Pages deployment.
          </p>
          <div className="project_cta">
            <a
              href="https://github.com/ranashilpa022-dot/age-calculator"
              className="btn"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://ranashilpa022-dot.github.io/age-calculator/"
              className="btn btn-primary"
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>
          </div>
        </article>

        {/* ===== Project 3 ===== */}
        <article className="project_item">
          <div className="project_image">
            <img src={project3} alt="Project 3" />
          </div>
          <h3>Hospital Website Template</h3>
          <p>
            A responsive hospital website template built using React.js.
          </p>
          <div className="project_cta">
            <a
              href="https://github.com/ranashilpa022-dot/react-hospital-website"
              className="btn"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://ranashilpa022-dot.github.io/react-hospital-website"
              className="btn btn-primary"
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Projects;

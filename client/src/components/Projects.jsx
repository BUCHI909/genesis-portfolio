import { motion } from "framer-motion";

import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import projects from "./data/projectsData";

import "../styles/projects.css";

export default function Projects() {

  return (

    <section
      className="projects-section"
      id="projects"
    >

      <div className="container">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="projects-heading"
        >

          <h2>
            My <span>Projects</span>
          </h2>

          <p>
            Some of the projects I’ve built
            using modern frontend and backend technologies.
          </p>

        </motion.div>

        {/* PROJECT GRID */}
        <div className="projects-grid">

          {
            projects.map((project) => (

              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="project-card"
              >

                {/* CATEGORY */}
                <span className="project-category">

                  {project.category}

                </span>

                {/* TITLE */}
                <h3>

                  {project.title}

                </h3>

                {/* DESCRIPTION */}
                <p className="project-description">

                  {project.description}

                </p>

                {/* TECH STACK */}
                <div className="project-tech">

                  {
                    project.tech.map((item, index) => (

                      <span key={index}>

                        {item}

                      </span>

                    ))
                  }

                </div>

                {/* BUTTONS */}
                <div className="project-buttons">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn"
                  >

                    <FaGithub />

                    GitHub

                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn live-btn"
                  >

                    <FaExternalLinkAlt />

                    Live Demo

                  </a>

                </div>

              </motion.div>

            ))
          }

        </div>

      </div>

    </section>
  );
}
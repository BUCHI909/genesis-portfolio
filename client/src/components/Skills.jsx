import { motion } from "framer-motion";

import skills from "./data/skillsData.js";

import "../styles/skills.css";

export default function Skills() {

  return (

    <section
      className="skills-section"
      id="skills"
    >

      <div className="container">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="skills-heading"
        >

          <h2>
            My <span>Skills</span>
          </h2>

          <p>
            Technologies and tools I use to
            build scalable and modern applications.
          </p>

        </motion.div>

        {/* SKILLS GRID */}
        <div className="skills-grid">

          {
            skills.map((skill) => {

              const Icon = skill.icon;

              return (

                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="skill-card"
                >

                  <Icon className="skill-icon" />

                  <h3>
                    {skill.title}
                  </h3>

                </motion.div>

              );

            })
          }

        </div>

      </div>

    </section>
  );
}
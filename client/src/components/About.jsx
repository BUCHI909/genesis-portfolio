import { motion } from "framer-motion";

import {
  FaCode,
  FaServer,
  FaDatabase,
} from "react-icons/fa";

import "../styles/about.css";

export default function About() {

  return (

    <section
      className="about-section"
      id="about"
    >

      <div className="container">

        {/* SECTION TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="about-heading"
        >

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            Passionate about building scalable,
            responsive and modern web applications.
          </p>

        </motion.div>

        {/* CONTENT */}
        <div className="row align-items-center">

          {/* LEFT SIDE */}
          <div className="col-lg-6">

            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >

              <h3 className="about-title">

                Full-Stack Developer
                based in Nigeria 🇳🇬

              </h3>

              <p className="about-text">

                I'm Genesis Onyebuchi James,
                a passionate software developer focused on
                creating modern digital experiences using
                React, JavaScript, Node.js, PostgreSQL,
                Bootstrap and scalable frontend architectures.

              </p>

              <p className="about-text">

                I enjoy building responsive interfaces,
                backend systems, interactive user experiences,
                and solving real-world problems with code.

              </p>

            </motion.div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-6">

            <div className="about-cards">

              {/* CARD 1 */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="about-card"
              >

                <FaCode className="about-icon" />

                <h4>
                  Frontend Development
                </h4>

                <p>
                  Building modern and responsive
                  user interfaces using React,
                  JavaScript and Bootstrap.
                </p>

              </motion.div>

              {/* CARD 2 */}
              <motion.div
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                viewport={{ once: true }}
                className="about-card"
              >

                <FaServer className="about-icon" />

                <h4>
                  Backend Development
                </h4>

                <p>
                  Creating APIs, authentication systems
                  and scalable backend architecture
                  using Node.js and Express.
                </p>

              </motion.div>

              {/* CARD 3 */}
              <motion.div
                initial={{ opacity: 0, y: 90 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1 }}
                viewport={{ once: true }}
                className="about-card"
              >

                <FaDatabase className="about-icon" />

                <h4>
                  Database Management
                </h4>

                <p>
                  Working with PostgreSQL and Aiven
                  cloud database services to manage
                  scalable application data.
                </p>

              </motion.div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
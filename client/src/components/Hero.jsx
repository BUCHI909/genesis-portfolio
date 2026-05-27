import { useTypewriter, Cursor } from "react-simple-typewriter";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

import { motion } from "framer-motion";

import profileImage from "../assets/profile.jpg";

import "../styles/hero.css";

export default function Hero() {

  // TYPEWRITER EFFECT
  const [text] = useTypewriter({

    words: [
      "Full-Stack Developer",
      "Software Developer",
      "React Developer",
      "Node.js Developer",
    ],

    loop: true,

    typeSpeed: 80,
    deleteSpeed: 50,
    delaySpeed: 1500,

  });

  return (

    <section
      className="hero-section"
      id="home"
    >

      <div className="container">

        <div className="row align-items-center min-vh-100">

          {/* LEFT CONTENT */}
          <div className="col-lg-7">

            <motion.div

              initial={{ opacity: 0, x: -80 }}

              animate={{ opacity: 1, x: 0 }}

              transition={{ duration: 1 }}

              className="hero-content"
            >

              {/* INTRO TEXT */}
              <p className="hero-intro">

                HELLO THERE 👋

              </p>

              {/* MAIN TITLE */}
              <h1 className="hero-title">

                Genesis Onyebuchi <span>James</span>

              </h1>

              {/* TYPEWRITER */}
              <h2 className="hero-subtitle">

                I'm a{" "}

                <span className="typing-text">

                  {text}

                </span>

                <Cursor cursorStyle="|" />

              </h2>

              {/* DESCRIPTION */}
              <p className="hero-description">

                I build responsive, scalable and
                modern web applications using
                React, JavaScript, Node.js,
                PostgreSQL, Bootstrap and
                modern frontend technologies.

              </p>

              {/* BUTTONS */}
              <div className="hero-buttons">

                <a
                  href="#projects"
                  className="btn hero-btn-primary"
                >

                  View Projects

                </a>

                <a
                  href="#contact"
                  className="btn hero-btn-outline"
                >

                  Hire Me

                </a>

              </div>

              {/* SOCIAL ICONS */}
              <div className="hero-socials">

                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >

                  <FaGithub />

                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >

                  <FaLinkedin />

                </a>

                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >

                  <FaWhatsapp />

                </a>

              </div>

            </motion.div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-5">

            <motion.div

              initial={{ opacity: 0, scale: 0.7 }}

              animate={{ opacity: 1, scale: 1 }}

              transition={{ duration: 1 }}

              className="hero-image-wrapper"
            >

              <div className="hero-image">

                <img
                  src={profileImage}
                  alt="Genesis Onyebuchi James"
                />

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  );
}
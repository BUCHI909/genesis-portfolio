import { useState } from "react";

import { motion } from "framer-motion";

import {
  FaGithub,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";

import "../styles/contact.css";

export default function Contact() {

  // FORM STATE
  const [formData, setFormData] = useState({

    name: "",
    email: "",
    message: "",

  });

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  // HANDLE SUBMIT
  const handleSubmit = (e) => {

    e.preventDefault();

    console.log(formData);

    alert("Message Sent Successfully!");

    setFormData({

      name: "",
      email: "",
      message: "",

    });

  };

  return (

    <section
      className="contact-section"
      id="contact"
    >

      <div className="container">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="contact-heading"
        >

          <h2>
            Contact <span>Me</span>
          </h2>

          <p>
            Interested in working together,
            collaborating or hiring me for a project?
          </p>

        </motion.div>

        <div className="row align-items-center">

          {/* LEFT SIDE */}
          <div className="col-lg-5">

            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="contact-info"
            >

              <h3>
                Let’s Build Something Amazing
              </h3>

              <p>
                I’m always open to discussing
                new opportunities, collaborations,
                and full-stack development projects.
              </p>

              {/* CONTACT ITEMS */}
              <div className="contact-item">

                <FaEnvelope className="contact-icon" />

                <span>
                  genesisjames444@gmail.com
                </span>

              </div>

              <div className="contact-item">

                <FaWhatsapp className="contact-icon" />

                <span>
                  +234 708 289 3101
                </span>

              </div>

              {/* SOCIAL LINKS */}
              <div className="contact-socials">

                <a href="https://github.com/BUCHI909">

                  <FaGithub />

                </a>

                <a href="#">

                  <FaWhatsapp />

                </a>

              </div>

            </motion.div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-7">

            <motion.form
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="contact-form"
            >

              {/* NAME */}
              <input
                type="text"
                name="name"
                placeholder="Your Name"

                value={formData.name}

                onChange={handleChange}

                required
              />

              {/* EMAIL */}
              <input
                type="email"
                name="email"
                placeholder="Your Email"

                value={formData.email}

                onChange={handleChange}

                required
              />

              {/* MESSAGE */}
              <textarea
                name="message"
                rows="6"
                placeholder="Your Message"

                value={formData.message}

                onChange={handleChange}

                required
              ></textarea>

              {/* BUTTON */}
              <button type="submit">

                Send Message

              </button>

            </motion.form>

          </div>

        </div>

      </div>

    </section>
  );
}
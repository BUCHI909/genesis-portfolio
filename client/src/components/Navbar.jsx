import { useState, useEffect } from "react";

import {
  FaBars,
  FaTimes,
} from "react-icons/fa";

import "../styles/navbar.css";

export default function Navbar() {

  // MOBILE MENU STATE
  const [menuOpen, setMenuOpen] = useState(false);

  // NAVBAR BACKGROUND ON SCROLL
  const [scrolled, setScrolled] = useState(false);

  // HANDLE SCROLL EFFECT
  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  return (

    <nav
      className={
        scrolled
          ? "navbar-section navbar-scrolled"
          : "navbar-section"
      }
    >

      <div className="container navbar-container">

        {/* LOGO */}
        <a href="#" className="navbar-logo">

          Genesis<span>.</span>

        </a>

        {/* NAV LINKS */}
        <ul
          className={
            menuOpen
              ? "navbar-links active"
              : "navbar-links"
          }
        >

          <li>
            <a href="#home">
              Home
            </a>
          </li>

          <li>
            <a href="#about">
              About
            </a>
          </li>

          <li>
            <a href="#skills">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact">
              Contact
            </a>
          </li>

        </ul>

        {/* MENU BUTTON */}
        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {
            menuOpen
              ? <FaTimes />
              : <FaBars />
          }

        </div>

      </div>

    </nav>
  );
}
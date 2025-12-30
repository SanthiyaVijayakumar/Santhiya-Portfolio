import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { Sun, Moon } from "lucide-react";

const navItems = ["Profile", "Skills", "Internship", "Work", "Contact"];

export default function Navbar() {
  const [dark, setDark] = useState(true); // ✅ default dark

  useEffect(() => {
    document.documentElement.classList.add("dark"); // ✅ apply on load
  }, []);

  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  const handleScroll = (id) => {
    const section = document.getElementById(id.toLowerCase());
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <h2 className="logo">Santhiya V</h2>

      <ul className="nav-links">
        {navItems.map((item, i) => (
          <li key={i} onClick={() => handleScroll(item)}>
            {item}
          </li>
        ))}
        <li>
          <button className="theme-toggle" onClick={toggleTheme}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </li>
      </ul>
    </nav>
  );
}

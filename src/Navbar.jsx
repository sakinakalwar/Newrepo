import { Link } from "react-router-dom";
import { useState } from "react";
import Home from "./Home";
import Program from "./Program";
// import { Contact } from "./Contact";
import Testimonial from "./Testimonial";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <svg width="45" height="45" viewBox="0 0 100 80">
          <path d="M10 30 L50 15 L90 30 L50 45 Z" fill="white" />
          <rect x="45" y="45" width="10" height="20" fill="white" />
        </svg>
        <span>Edusity</span>
      </div>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        {open ? "✖" : "☰"}
      </button>

      <ul className={`nav-links ${open ? "open" : ""}`}>
        <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link to="/courses" onClick={() => setOpen(false)}>program</Link></li>
        <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
        <li><Link to="/compus" onClick={() => setOpen(false)}>Compus</Link></li>
        <li><Link to="/testimonial" onClick={() => setOpen(false)}>testimonial</Link></li>
        <li><Link to="/Contact" onClick={() => setOpen(false)}>Contact</Link></li> 
        
      </ul>
    </nav>
    </>

  );
}

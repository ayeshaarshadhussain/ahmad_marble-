import { Sun, Moon, Menu } from "lucide-react";
import lightLogo from "../assets/logos/light_logo.png";
import darkLogo from "../assets/logos/dark_logo.png";
import "../styles/Navbar.css";

function Navbar({ darkMode, toggleTheme }) {
  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Categories", href: "#categories" },
    { name: "Our Work", href: "#work" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
      <div className="container">

       <a className="navbar-brand" href="#home">
  <img
    src={darkMode ? darkLogo : lightLogo}
    alt="Ahmad Marble"
    className="brand-logo"
  />
  <span className="brand-name">AHMAD MARBLE</span>
</a>

        <button
          className="navbar-toggler menu-btn"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <Menu size={26} />
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarMenu"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            {links.map((link) => (
              <li className="nav-item" key={link.href}>
                <a className="nav-link" href={link.href}>
                  {link.name}
                </a>
              </li>
            ))}

            <li className="nav-item">
              <button
                className="theme-btn"
                onClick={toggleTheme}
                aria-label={
                  darkMode
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
              >
                {darkMode ? <Sun size={22} /> : <Moon size={22} />}
              </button>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
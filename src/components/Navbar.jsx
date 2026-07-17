import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <header className="navbar">

      <div className="container nav-container">

        <Link
          className="logo"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          Shayan<span>.</span>
        </Link>

        <nav>

          <ul className={menuOpen ? "nav-links active" : "nav-links"}>

            <li>
              <NavLink
                to="/"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                onClick={() => setMenuOpen(false)}
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/skills"
                onClick={() => setMenuOpen(false)}
              >
                Skills
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/projects"
                onClick={() => setMenuOpen(false)}
              >
                Projects
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </NavLink>
            </li>

          </ul>

        </nav>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >

          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}

        </button>

      </div>

    </header>

  );
}

export default Navbar;
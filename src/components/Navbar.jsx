import { Link, NavLink } from "react-router-dom";


function Navbar() {
  return (
    <header className="navbar">

      <div className="container nav-container">

        <Link className="logo" to="/">
          Shayan<span>.</span>
        </Link>

        <nav>

          <ul className="nav-links">

            <li>
              <NavLink to="/">Home</NavLink>
            </li>

            <li>
              <NavLink to="/about">About</NavLink>
            </li>

            <li>
              <NavLink to="/skills">Skills</NavLink>
            </li>

            <li>
              <NavLink to="/projects">Projects</NavLink>
            </li>

            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>

          </ul>


        </nav>

      </div>

    </header>
  );
}

export default Navbar;
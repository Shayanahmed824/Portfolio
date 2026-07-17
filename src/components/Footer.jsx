import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-content">

        <Link to="/" className="footer-logo">
          Shayan<span>.</span>
        </Link>

        <p>
          © 2026 <span>Shayan Ahmed</span>. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
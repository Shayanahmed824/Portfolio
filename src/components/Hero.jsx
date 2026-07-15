import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <motion.section
  className="hero"
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>

    <div className="blob blob1"></div>
<div className="blob blob2"></div>
<div className="blob blob3"></div>

  <div className="hero-content">

    <p className="hero-tag">
      👋 Welcome to my Portfolio
    </p>

    <h1>
      Hi, I'm <span>Shayan Ahmed</span>
    </h1>

    <h2>
      Full Stack Developer & BSCS Student
    </h2>

    <p className="hero-description">
      I build modern, responsive and user-friendly web applications
      using React, ASP.NET Core MVC, Flutter, C#, SQL Server and
      JavaScript.
    </p>


    <div className="hero-buttons">

      <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
        <Link to="/projects" className="btn btn-primary">
          View Projects
        </Link>
      </motion.div>

      <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
        <Link to="/contact" className="btn btn-outline">
          Contact Me
        </Link>
      </motion.div>

    </div>
    

</div>
  <div className="scroll-indicator">
    ↓
  </div>
</motion.section>
  );
}



export default Hero;
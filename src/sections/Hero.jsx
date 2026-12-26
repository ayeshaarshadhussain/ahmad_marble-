import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImage from "../assets/images/hero-image.jpeg";
import "../styles/Hero.css";

function Hero() {
  return (
    <section id="home" className="hero-section">

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="hero-label">
            AHMAD MARBLE
          </span>

          <h1>
            Natural Stone.
            <br />
            Timeless Beauty.
          </h1>

          <p>
            Explore our collection of marble, granite
            and natural stone.
          </p>

          <a href="#categories" className="hero-btn">
            Explore Collection
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>

      <div className="hero-image">
        <img
          src={heroImage}
          alt="Ahmad Marble Shop"
        />
      </div>

    </section>
  );
}

export default Hero;
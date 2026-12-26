import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import shopImage from "../assets/images/about-image.jfif";
import "../styles/About.css";

function About() {
  const features = [
    "Quality Materials",
    "Variety of Designs",
    "Customer Satisfaction",
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">

        <div className="about-heading">
          <span>DISCOVER OUR BUSINESS</span>
          <h2>About Us</h2>
          <div className="about-line"></div>
        </div>

        <div className="row align-items-center g-5">

          {/* Shop Image */}

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="about-image">
              <img
                src={shopImage}
                alt="Ahmad Marble shop front"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* About Content */}

          <motion.div
            className="col-lg-6 about-content"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3>
              Quality Stone.
              <br />
              Beautiful Spaces.
            </h3>

            <p>
              At Ahmad Marble, we offer a collection
              of natural marble and granite for
              residential and commercial places.
            </p>

            <p>
              From elegant flooring to marble slabs
              and staircases, explore materials that
              complement your home and style.
            </p>

            <div className="about-features">
              {features.map((feature) => (
                <div className="about-feature" key={feature}>
                  <CheckCircle size={20} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="about-btn">
              Contact Us
              <ArrowRight size={18} />
            </a>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About; 
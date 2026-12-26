import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  MapPin,
  Navigation,
  ExternalLink,
} from "lucide-react";

import "../styles/Contact.css";

function Contact() {
  const zongNumber = "923145678146";
  const jazzNumber = "923212241235";

 
  const mapLink =
  "https://www.google.com/maps?cid=14471295032223642491";

const directionsLink =
  "https://www.google.com/maps/dir/?api=1&destination=24.86491950641012,67.2167952702822";

const mapEmbed =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.9718062418456!2d67.2163125!3d24.864812499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb331da6c57457f%3A0xc8d45e2d6bc1f37b!2sAhmad%20Marble%20Yar%20Mohammad%20Goth!5e0!3m2!1sen!2s!4v1798301239255!5m2!1sen!2s";
  
  const message = encodeURIComponent(
    "Assalamualaikum! I would like to know more about your marble collection."
  );

  const whatsappLink =
    `https://wa.me/${zongNumber}?text=${message}`;

 

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <div className="contact-heading">
          <span>LET'S GET IN TOUCH</span>
          <h2>Contact Us</h2>
          <div className="contact-line"></div>
          <p>
            We're here to help with your next project.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">

          {/* Contact information */}

          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-details">

              {/* Zong Number */}

              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>

                <div>
                  <span>Zong — Call & WhatsApp</span>
                  <h3>0314-5678146</h3>

                  <a
                    href={`tel:+${zongNumber}`}
                    className="contact-call"
                  >
                    Call Now
                  </a>
                </div>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
              >
                <MessageCircle size={21} />
                Chat on WhatsApp
              </a>

              <hr />

              {/* Jazz Number */}

              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>

                <div>
                  <span>Jazz — Direct Call</span>
                  <h3>0321-2241235</h3>

                  <a
                    href={`tel:+${jazzNumber}`}
                    className="contact-call"
                  >
                    Call Now
                  </a>
                </div>
              </div>

              <hr />

              {/* Shop Address */}

              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>

                <div>
                  <span>Visit Our Shop</span>
                  <h3>Ahmad Marble</h3>
                  <p>
                 V678+WGJ, Khuldabad Quaidabad,
                 Karachi, 75120, Pakistan.
                    </p>
                </div>
              </div>

              <a
                href={directionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="directions-btn"
              >
                <Navigation size={19} />
                Get Directions
              </a>

            </div>
          </motion.div>

          {/* Google Maps */}

          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-map">

              <iframe
  src={mapEmbed}
  title="Ahmad Marble Shop Location"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
></iframe>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="map-open-btn"
              >
                Open in Google Maps
                <ExternalLink size={18} />
              </a>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
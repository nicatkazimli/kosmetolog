import React from "react";
import { FaFacebookF, FaInstagram, FaTiktok, FaEnvelope } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h2 className="contact-title">Bizimlə əlaqə saxlayın</h2>
      <p className="contact-text">
        Sualınız, sifarişiniz və ya görüş üçün bizimlə əlaqə saxlamaqdan çəkinməyin.
      </p>

      <div className="contact-content">
        {/* Sol tərəf */}
        <div className="contact-info">
          <h3>Əlaqə məlumatları</h3>
          <p>
            <strong>📞 Telefon:</strong>{" "}
            <a href="https://wa.me/994513562838" target="_blank" rel="noreferrer">
              +994 51 356 28 38
            </a>
          </p>
          <p>
            <strong>📧 Email:</strong>{" "}
            <a href="mailto:info@beautycenter.az">info@beautycenter.az</a>
          </p>
          <p>
            <strong>📍 Ünvan:</strong> Bakı şəhəri, Nərimanov, Ağa Nemətulla küç.
          </p>

          <form className="contact-form">
            <input type="text" placeholder="Adınız" required />
            <input type="email" placeholder="Email ünvanınız" required />
            <textarea placeholder="Mesajınız" rows="4" required></textarea>
            <div className="btn-group">
              <button type="submit" className="order-btn">
                <span>Göndər</span>
              </button>

              <div className="social-buttons">
                <a href="#" target="_blank" rel="noreferrer" className="social-btn">
                  <FaFacebookF />
                </a>
                <a href="#" target="_blank" rel="noreferrer" className="social-btn">
                  <FaInstagram />
                </a>
                <a href="#" target="_blank" rel="noreferrer" className="social-btn">
                  <FaTiktok />
                </a>
                <a href="mailto:info@beautycenter.az" className="social-btn">
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </form>
        </div>

        {/* Sağ tərəf — Xəritə */}
        <div className="contact-map">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.938017196846!2d49.86440601538175!3d40.409261879364245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d8b0028a1cf%3A0x447e20fbe73b0563!2sNarimanov%20Park!5e0!3m2!1sen!2saz!4v1698780000000!5m2!1sen!2saz"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;

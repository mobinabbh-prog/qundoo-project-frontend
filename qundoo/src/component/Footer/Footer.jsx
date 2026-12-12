import "./Footer.css";
import footer_logo from "../../assets/images/footer-logo.png";
import sweets from "../../assets/images/Persian-Pastry-Platter-Sticker.png";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <section id="footer">
      {/* Footer Wave */}
      <svg
        className="footer-wave"
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
      >
        <path
          d="
            M0,65
            C150,0 250,145 430,90
            C590,40 610,5 760,25
            C900,50 950,105 1080,60
            C1220,5 1300,0 1440,25
            L1440,150
            L0,150 Z
          "
          fill="#bc875c"
        />
      </svg>

      <footer className="main-footer-container">
        {/* Logo Section */}
        <div className="logo-text-footer">
          <img
            src={footer_logo}
            alt="قندوو - شیرینی اصیل ایرانی"
            id="footer-logo"
          />
        </div>

        {/* Contact Section */}
        <div className="footer-contact-us">
          <div className="footer-contact-title">
            <span>ارتباط با ما</span>
            <div className="contact-title-line"></div>
          </div>

          <div className="footer-text" id="footer-phone">
            <span className="icon">
              <FiPhone />
            </span>
            <span>071-37201800</span>
          </div>

          <div className="footer-text" id="footer-whatsup">
            <span className="icon">
              <FaWhatsapp />
            </span>
            <span>989171966927+</span>
          </div>

          <div className="footer-text" id="footer-email">
            <span className="icon">
              <FiMail />
            </span>
            <span>qandoo.co@gmail.com</span>
          </div>

          <div className="footer-text" id="footer-location">
            <span className="icon">
              <FiMapPin />
            </span>
            <span>شیراز – بلوار مدرس – مدرس 29</span>
          </div>
        </div>

        {/* Brand Slogan Section */}
        <div className="footer-title">
          <span className="footer-title-fa">ما به زندگی طعم می‌بخشیم</span>

          <span className="footer-title-en">We Add Flavor To Life</span>

          <img src={sweets} alt="شیرینی‌های قندوو" id="platter-icon" />
        </div>
      </footer>
    </section>
  );
}

export default Footer;

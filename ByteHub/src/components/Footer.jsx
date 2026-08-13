import logo from "../assets/logo.png";
import "./css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <a href="#" className="footer-logo">
            <img src={logo} alt="ByteHub Logo" />
          </a>

          <p>
            Your daily hub for technology news, AI innovations, gadgets, and
            digital trends.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">
              f
            </a>

            <a href="#" aria-label="Twitter">
              𝕏
            </a>

            <a href="#" aria-label="LinkedIn">
              in
            </a>

            <a href="#" aria-label="GitHub">
              ◉
            </a>
          </div>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>

          <a href="#">Home</a>
          <a href="#">Technology</a>
          <a href="#">AI</a>
          <a href="#">Gadgets</a>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h3>Categories</h3>

          <a href="#">Cybersecurity</a>
          <a href="#">Programming</a>
          <a href="#">Startups</a>
          <a href="#">Science</a>
        </div>

        {/* About */}
        <div className="footer-column footer-about">
          <h3>ByteHub</h3>

          <p>
            Stay informed. Stay curious.
            <br />
            Stay ahead of the tech world.
          </p>

          <a href="#" className="footer-back-top">
            Back to top ↑
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ByteHub. All rights reserved.</p>

        <p>Built for Tech Lovers</p>
      </div>
    </footer>
  );
}

export default Footer;

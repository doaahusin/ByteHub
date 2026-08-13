import "./css/Hero.css";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        {/* Text */}
        <div className="hero-content">
          <span className="hero-label">THE FUTURE OF TECHNOLOGY</span>

          <h1>
            Stay Ahead of the
            <span> Tech World</span>
          </h1>

          <p>
            Discover the latest technology, AI innovations, gadgets, and digital
            trends shaping the future.
          </p>

          <button className="hero-btn">
            Explore Latest News
            <span>→</span>
          </button>
        </div>

        {/* Image */}
        <div className="hero-visual">
          <div className="hero-glow"></div>

          <img src={heroImage} alt="Technology" />
        </div>
      </div>
    </section>
  );
}

export default Hero;

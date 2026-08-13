import logo from "../assets/logo.png";
import "./css/Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#home" className="logo">
          <img src={logo} alt="ByteHub Logo" />
        </a>

        <nav className="nav-links">
          <a href="#home" className="nav-link active">
            Home
          </a>

          <a href="#latest-news" className="nav-link">
            Latest News
          </a>

          <a href="#categories" className="nav-link">
            Categories
          </a>

          <a href="#stay-updated" className="nav-link">
            Stay Updated
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

import "../styles/Navbar.css";
import { Link } from "react-router-dom";
import Button from "./Button";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <div className="logo-icon">
          ✦
        </div>

        <h1 className="logo">Mini Creative Studio</h1>
      </div>

      <div className="nav-links">
        <Link to="/register">
          <Button text="Get Started" />
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
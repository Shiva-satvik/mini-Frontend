import "../styles/Hero.css";
import Button from "./Button";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          ✨ AI Powered Image Generation
        </span>

        <h1>
          Transform Your
          <span> Ideas Into Reality</span>
        </h1>

        <p>
          Create stunning AI artwork from simple text prompts.
          Generate, refine and organize your creations in one place.
        </p>

        <Link to="/Register">
          <Button text="Start Creating" />
        </Link>

      </div>

    </section>
  );
}

export default Hero;
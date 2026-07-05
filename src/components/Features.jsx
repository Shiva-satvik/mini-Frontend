import "../styles/Features.css";

function Features() {
  return (
    <section className="feature-section">

      <h2 className="feature-heading">Why Choose Mini Creative Studio?</h2>

      <div className="feature-container">

        <div className="feature-card">
          <div className="feature-icon">🎨</div>

          <h3>Generate Images</h3>

          <p>
            Create high-quality AI images from simple text prompts.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">✨</div>

          <h3>Refine Images</h3>

          <p>
            Improve generated images with AI-powered refinement.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🖼️</div>

          <h3>Personal Gallery</h3>

          <p>
            Save and organize all your generated images in one place.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Features;

import { ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <p className="eyebrow">THE ART OF PREMIUM LIVING</p>

        <h1>
          ELEVATE YOUR
          <br />
          <span>EVERYDAY.</span>
        </h1>

        <p className="hero-description">
          Discover a world of timeless style, premium quality
          and carefully selected essentials.
        </p>

        <a href="#products" className="hero-button">
          EXPLORE COLLECTION
          <ArrowRight size={19} />
        </a>

        <div className="hero-stats">
          <div>
            <strong>500+</strong>
            <span>Products</span>
          </div>
          <div>
            <strong>4.9/5</strong>
            <span>Customer Rating</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Premium Style</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
          alt="Premium fashion collection"
        />
        <div className="image-label">
          <span>CURATED FOR YOU</span>
          <strong>THE LUXE COLLECTION</strong>
        </div>
      </div>

    </section>
  );
}

export default Hero;

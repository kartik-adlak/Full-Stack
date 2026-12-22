
import { ShoppingBag } from "lucide-react";

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-content">

        <div>
          <div className="footer-logo">
            <ShoppingBag size={25} />
            KARTIK LUXE.
          </div>

          <p>
            Redefining everyday shopping with premium
            products and timeless style.
          </p>
        </div>

        <div>
          <h3>EXPLORE</h3>
          <a href="#home">Home</a>
          <a href="#products">Collection</a>
          <a href="#about">About Us</a>
        </div>

        <div>
          <h3>FOLLOW US</h3>
          <div className="social-icons">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>

      </div>

      <div className="copyright">
        © 2026 Kartik Store Luxe. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

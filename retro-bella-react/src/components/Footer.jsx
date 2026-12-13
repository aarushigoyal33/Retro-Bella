import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="brand">
        <h3>RETRO <em style={{ color: 'var(--sangria)' }}>BELLA</em></h3>
        <p>A New York / Paris fashion house designing for the space between two cities.</p>
      </div>
      <div>
        <span className="label">Shop</span>
        <ul>
          <li><Link to="/shop">New Arrivals</Link></li>
          <li><Link to="/shop#women">Outerwear</Link></li>
          <li><Link to="/shop#footwear">Footwear</Link></li>
        </ul>
      </div>
      <div>
        <span className="label">House</span>
        <ul>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/lookbook">Lookbook</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
      <div>
        <span className="label">Follow</span>
        <ul><li><a href="#">Instagram</a></li><li><a href="#">Pinterest</a></li><li><a href="#">TikTok</a></li></ul>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Retro Bella. All rights reserved.</span>
        <span>New York — Paris</span>
      </div>
    </footer>
  );
}

import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <div className="logo-icon-img">
          {/* Using a CSS shape for the logo to match the U image roughly if instant asset isn't available, 
              or simple text with gradient as placeholder for the "U" */}
          <span className="logo-u">U</span>
        </div>
        <span className="logo-text">Urim</span>
      </div>

      <div className="nav-links">
        <a href="#product">Product</a>
        <a href="#pricing">Pricing</a>
        <a href="#company">Company</a>
        <a href="#blog">Blog</a>
      </div>

      <div className="nav-actions">
        <button className="signup-button">Sign Up</button>
      </div>
    </nav>
  );
}

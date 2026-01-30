import './FooterCTA.css';

export default function FooterCTA() {
    return (
        <footer className="footer-cta">
            <div className="footer-content">
                <p className="footer-text">
                    Get the first news to smart messaging going to Urim: AI-First Messaging
                </p>
                <button className="footer-button">Get Started</button>
            </div>

            <div className="footer-links-bar">
                <div className="footer-nav">
                    <a href="#product">Product</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#company">Company</a>
                    <a href="#blog">Blog</a>
                </div>

                <div className="social-links">
                    {/* Placeholders for social icons */}
                    <span className="social-icon">f</span>
                    <span className="social-icon">t</span>
                    <span className="social-icon">i</span>
                    <span className="social-icon">y</span>
                </div>
            </div>
        </footer>
    );
}

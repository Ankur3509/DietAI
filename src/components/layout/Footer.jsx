import React from 'react';
import { Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="logo">
                            <Activity size={32} color="var(--primary)" />
                            <span>DietAI</span>
                        </Link>
                        <p>Science-based personalized diet planning for a healthier you.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Product</h4>
                        <ul>
                            <li><Link to="/pricing">Pricing</Link></li>
                            <li><Link to="/signup">Start Free Trial</Link></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Company</h4>
                        <ul>
                            <li><Link to="/">About Us</Link></li>
                            <li><Link to="/">Science</Link></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Legal</h4>
                        <ul>
                            <li><Link to="/legal">Privacy Policy</Link></li>
                            <li><Link to="/legal">Terms of Service</Link></li>
                            <li><Link to="/legal">Medical Disclaimer</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 DietAI. All rights reserved. Not medical advice.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

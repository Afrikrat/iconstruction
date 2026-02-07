import { MapPin, Phone, Mail, Lock } from 'lucide-react';
import './Footer.css';
import logo from '../../assets/logo.png';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <div className="footer-logo">
                            <img src={logo} alt="Iconstruction" />
                            <span>Iconstruction</span>
                        </div>
                        <address>
                            <p><MapPin size={16} /> 45 Independence Avenue</p>
                            <p>Ridge, Accra, Ghana</p>
                            <p><Phone size={16} /> +233 30 295 0000</p>
                            <p><Mail size={16} /> info@iconstruction.gh</p>
                        </address>
                        <p className="reg-number">RCT No: D3K4-GHA-MIN-24</p>
                    </div>

                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#services">Civil Infrastructure</a></li>
                            <li><a href="#services">Mining Support Services</a></li>
                            <li><a href="#projects">Featured Projects</a></li>
                            <li><a href="#compliance">Safety & HSE</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Corporate</h4>
                        <ul>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#investors">Investor Relations</a></li>
                            <li><a href="#careers">Careers</a></li>
                            <li><a href="#news">News & Insights</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Tender Portal</h4>
                        <p>Secure access for subcontractors and suppliers.</p>
                        <button className="tender-btn">
                            <Lock size={16} /> Partner Login
                        </button>

                        <div className="cert-logos">
                            <span>ISO 9001</span>
                            <span>Ghana Chamber of Mines</span>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Iconstruction & Engineering Services Ltd. All Rights Reserved.</p>
                    <div className="legal-links">
                        <a href="#privacy">Privacy Policy</a>
                        <a href="#terms">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

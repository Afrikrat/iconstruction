import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';
import logo from '../../assets/logo.png';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                <a href="/" className="navbar-logo">
                    <img src={logo} alt="Iconstruction Logo" />
                    <span>Iconstruction</span>
                </a>

                <div className="navbar-links">
                    <a href="#services" className="nav-link">Services</a>
                    <a href="#projects" className="nav-link">Projects</a>
                    <a href="#compliance" className="nav-link">Compliance</a>
                    <a href="#about" className="nav-link">About</a>
                    <a href="#contact" className="navbar-cta">Contact Us</a>
                </div>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
                <div className="mobile-links">
                    <a href="#services" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Services</a>
                    <a href="#projects" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Projects</a>
                    <a href="#compliance" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>Compliance</a>
                    <a href="#about" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>About</a>
                    <a href="#contact" className="mobile-cta" onClick={() => setMobileMenuOpen(false)}>Contact Us</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

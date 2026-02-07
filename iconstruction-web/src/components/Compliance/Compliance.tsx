import { ShieldCheck, Leaf, HardHat } from 'lucide-react';
import './Compliance.css';

const Compliance = () => {
    return (
        <section id="compliance" className="compliance-section section">
            <div className="container">
                <div className="compliance-grid">
                    <div className="compliance-content">
                        <h2>Uncompromising Standards</h2>
                        <p className="subtitle">Safety and sustainability are at the core of our operations.</p>

                        <div className="compliance-list">
                            <div className="compliance-item">
                                <div className="icon-box">
                                    <ShieldCheck size={32} />
                                </div>
                                <div className="text">
                                    <h3>ISO 9001:2015 Certified</h3>
                                    <p>Quality management systems ensuring consistent execution.</p>
                                </div>
                            </div>

                            <div className="compliance-item">
                                <div className="icon-box">
                                    <HardHat size={32} />
                                </div>
                                <div className="text">
                                    <h3>Zero Harm Policy</h3>
                                    <p>Industry-leading HSE protocols protecting our workforce.</p>
                                </div>
                            </div>

                            <div className="compliance-item">
                                <div className="icon-box">
                                    <Leaf size={32} />
                                </div>
                                <div className="text">
                                    <h3>Sustainable Construction</h3>
                                    <p>LEED-compliant methodologies aiming for net-zero impact.</p>
                                </div>
                            </div>
                        </div>

                        <button className="compliance-btn">Download HSE Policy</button>
                    </div>

                    <div className="compliance-visual">
                        <div className="stat-card">
                            <span className="number">100%</span>
                            <span className="label">Compliance Rate</span>
                        </div>
                        <div className="decorative-circle"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Compliance;

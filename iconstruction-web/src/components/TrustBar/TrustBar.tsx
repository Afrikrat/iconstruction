import './TrustBar.css';

const TrustBar = () => {
    const clients = [
        "Asante Gold Bibiani",
        "Chirano Gold Mines",
        "Kubi Gold",
        "Ghana Chamber of Mines",
        "Ministry of Roads & Highways",
        "Minerals Commission"
    ];

    return (
        <section className="trust-bar section">
            <div className="container">
                <p className="trust-label">Trusted by Ghana's Mining & Infrastructure Leaders</p>
                <div className="logos-grid">
                    {clients.map((client, index) => (
                        <div key={index} className="logo-placeholder">
                            <span>{client}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustBar;

import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                {/* Background image represents robust infrastructure/mining */}
                <img
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
                    alt="Industrial Construction and Mining"
                />
            </div>

            {/* Gold Dust / Ore particle effect overlay could go here */}
            <div className="hero-overlay"></div>

            <div className="container hero-content">
                <h1 className="hero-headline">
                    Engineering <span className="highlight">Ghana's Future</span>
                </h1>
                <p className="hero-subheadline">
                    Delivering world-class construction and mining support services.
                    From the depths of Bibiani to the highways of Accra, we build
                    the infrastructure that powers the nation.
                </p>
                <div className="hero-cta-group">
                    <button className="btn btn-primary">Our Projects</button>
                    <button className="btn btn-outline">Partner With Us</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;

import { Building2, Component, Trees, Factory } from 'lucide-react';
import './Services.css';

const Services = () => {
    const services = [
        {
            icon: <Component size={48} />,
            title: "Civil Infrastructure",
            description: "Engineering robust transport networks including roads, bridges, and mass transit systems."
        },
        {
            icon: <Building2 size={48} />,
            title: "Commercial High-Rise",
            description: "State-of-the-art office complexes and luxury residential towers defining the skyline."
        },
        {
            icon: <Trees size={48} />,
            title: "Sustainable Urban Planning",
            description: "Eco-centric development strategies integrating green spaces with modern living."
        },
        {
            icon: <Factory size={48} />,
            title: "Industrial Engineering",
            description: "Heavy industrial facilities, processing plants, and manufacturing hubs built for efficiency."
        }
    ];

    return (
        <section id="services" className="services-section section">
            <div className="container">
                <div className="section-header">
                    <h2>Core Capabilities</h2>
                    <p className="section-subtitle">Delivering excellence across diverse engineering disciplines.</p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

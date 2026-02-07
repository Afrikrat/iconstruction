import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Clock, CheckCircle } from 'lucide-react';
import './Projects.css';
import projectBridge from '../../assets/project-bridge.png';
import heroBg from '../../assets/hero-bg.jpg';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: "Horizon Span Bridge",
            location: "Accra, Ghana",
            category: "Civil Infrastructure",
            image: projectBridge,
            tags: ["On Budget", "Ahead of Schedule"],
            stats: { value: "$120M", duration: "24 Months" }
        },
        {
            id: 2,
            title: "Meridian Heights",
            location: "Tema, Ghana",
            category: "Commercial High-Rise",
            image: heroBg, // Reusing hero image as placeholder
            tags: ["LEED Certified", "Smart Building"],
            stats: { value: "$85M", duration: "18 Months" }
        },
        {
            id: 3,
            title: "Volta Industrial Complex",
            location: "Volta Region",
            category: "Industrial Engineering",
            image: projectBridge, // Resusing bridge for demo
            tags: ["ISO 9001", "Safety Award"],
            stats: { value: "$200M", duration: "36 Months" }
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextProject = () => {
        setCurrentIndex((prev) => (prev + 1) % projects.length);
    };

    const prevProject = () => {
        setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    };

    const currentProject = projects[currentIndex];

    return (
        <section id="projects" className="projects-section section">
            <div className="container">
                <div className="section-header">
                    <h2>Featured Projects</h2>
                    <p className="section-subtitle">Engineering marvels that define skylines and connect communities.</p>
                </div>

                <div className="project-carousel">
                    <button className="carousel-btn prev" onClick={prevProject} aria-label="Previous project">
                        <ArrowLeft />
                    </button>

                    <div className="project-card fade-in" key={currentProject.id}>
                        <div className="project-image-container">
                            <img src={currentProject.image} alt={currentProject.title} />
                            <div className="project-overlay">
                                <span className="case-study-label">Case Study</span>
                            </div>
                        </div>

                        <div className="project-details">
                            <span className="project-category">{currentProject.category}</span>
                            <h3>{currentProject.title}</h3>
                            <p className="project-location">{currentProject.location}</p>

                            <div className="project-tags">
                                {currentProject.tags.map((tag, idx) => (
                                    <span key={idx} className="tag">
                                        {tag.includes("LEED") ? <Award size={14} /> : <CheckCircle size={14} />} {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="project-stats">
                                <div className="stat">
                                    <span className="stat-label">Value</span>
                                    <span className="stat-value">{currentProject.stats.value}</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-label">Duration</span>
                                    <span className="stat-value"><Clock size={14} /> {currentProject.stats.duration}</span>
                                </div>
                            </div>

                            <button className="view-project-btn">View Case Study</button>
                        </div>
                    </div>

                    <button className="carousel-btn next" onClick={nextProject} aria-label="Next project">
                        <ArrowRight />
                    </button>
                </div>

                <div className="carousel-indicators">
                    {projects.map((_, idx) => (
                        <button
                            key={idx}
                            className={`indicator ${idx === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(idx)}
                            aria-label={`Go to project ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

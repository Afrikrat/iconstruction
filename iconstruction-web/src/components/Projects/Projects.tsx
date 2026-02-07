import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, MapPin, BarChart3, Clock, CheckCircle } from 'lucide-react';
import './Projects.css';

interface Project {
    id: number;
    title: string;
    category: string;
    location: string;
    description: string;
    images: string[]; // Changed to array of strings
    stats: { label: string; value: string }[];
    tags: string[];
}

const projectsData: Project[] = [
    {
        id: 1,
        title: "Copper Sulphate Storage Tank",
        category: "Mining Infrastructure",
        location: "Asante Gold Mines, Bibiani",
        description: "Design, fabrication, and installation of a high-capacity Copper Sulphate solution storage system. This critical infrastructure supports the mine's processing capabilities with robust safety features and corrosion-resistant materials tailored for chemical storage.",
        images: [
            "https://iili.io/fm7WVIa.jpg",
            "https://iili.io/fm7WWhJ.jpg",
            "https://iili.io/fm7WEkF.jpg",
            "https://iili.io/fm7WGmg.jpg"
        ],
        stats: [
            { label: "Capacity", value: "500m³" },
            { label: "Duration", value: "6 Mo" },
            { label: "Safety", value: "100%" }
        ],
        tags: ["SMIP Piping", "Structural Steel", "Chemical Storage", "Mining"]
    },
    {
        id: 2,
        title: "Chirano Gold Mine Expansion",
        category: "Civil Engineering",
        location: "Chirano, Western North Region",
        description: "Comprehensive civil works for the mine expansion project, including access roads, drainage systems, and structural foundations for new processing units. Delivered ahead of schedule with zero lost-time injuries.",
        images: [
            "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&q=80&w=1600"
        ],
        stats: [
            { label: "Concrete", value: "12k m³" },
            { label: "Man-Hours", value: "450k" },
            { label: "Team", value: "120+" }
        ],
        tags: ["Civil Works", "Roads", "Foundations"]
    }
];

const Projects = () => {
    const [currentProject, setCurrentProject] = useState(0);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const nextProject = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        // Reset image index when changing project
        setCurrentImageIndex(0);
        setCurrentProject((prev) => (prev + 1) % projectsData.length);
        setTimeout(() => setIsAnimating(false), 500);
    };

    const prevProject = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrentImageIndex(0);
        setCurrentProject((prev) => (prev - 1 + projectsData.length) % projectsData.length);
        setTimeout(() => setIsAnimating(false), 500);
    };

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent bubbling if needed
        const images = projectsData[currentProject].images;
        if (images.length > 1) {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }
    };

    const project = projectsData[currentProject];

    // Auto-rotate images if multiple exist
    useEffect(() => {
        const images = projectsData[currentProject].images;
        if (images.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [currentProject]);

    return (
        <section id="projects" className="projects-section section">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Our Work</span>
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="section-subtitle">Delivering precision and excellence across Ghana's mining and infrastructure sectors.</p>
                </div>

                <div className="project-carousel">
                    <button className="carousel-btn prev" onClick={prevProject} aria-label="Previous project">
                        <ArrowLeft size={24} />
                    </button>

                    <div className={`project-card ${isAnimating ? 'animating' : ''}`}>
                        <div className="project-image-container" onClick={nextImage} style={{ cursor: project.images.length > 1 ? 'pointer' : 'default' }}>
                            <img
                                src={project.images[currentImageIndex]}
                                alt={`${project.title} - View ${currentImageIndex + 1}`}
                                loading="lazy"
                            />
                            <div className="project-overlay">
                                <span className="case-study-label">Case Study</span>
                                {project.images.length > 1 && (
                                    <span className="case-study-label">
                                        Img {currentImageIndex + 1}/{project.images.length}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="project-details">
                            <span className="project-category">{project.category}</span>
                            <h3>{project.title}</h3>
                            <div className="project-location">
                                <MapPin size={16} />
                                {project.location}
                            </div>

                            <p className="project-description">{project.description}</p>

                            <div className="project-tags">
                                {project.tags.map((tag, idx) => (
                                    <span key={idx} className="tag">#{tag}</span>
                                ))}
                            </div>

                            <div className="project-stats">
                                <div className="stat">
                                    <span className="stat-label"><BarChart3 size={14} /> {project.stats[0].label}</span>
                                    <span className="stat-value">{project.stats[0].value}</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-label"><Clock size={14} /> {project.stats[1].label}</span>
                                    <span className="stat-value">{project.stats[1].value}</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-label"><CheckCircle size={14} /> {project.stats[2].label}</span>
                                    <span className="stat-value">{project.stats[2].value}</span>
                                </div>
                            </div>

                            <button className="view-project-btn">
                                View Case Study <ExternalLink size={16} style={{ marginLeft: '8px' }} />
                            </button>
                        </div>
                    </div>

                    <button className="carousel-btn next" onClick={nextProject} aria-label="Next project">
                        <ArrowRight size={24} />
                    </button>
                </div>

                <div className="carousel-indicators">
                    {projectsData.map((_, idx) => (
                        <button
                            key={idx}
                            className={`indicator ${idx === currentProject ? 'active' : ''}`}
                            onClick={() => setCurrentProject(idx)}
                            aria-label={`Go to project ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

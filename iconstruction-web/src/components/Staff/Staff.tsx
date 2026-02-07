import { Linkedin, Mail } from 'lucide-react';
import './Staff.css';

interface StaffMember {
    name: string;
    role: string;
    image: string;
    bio: string;
}

const team: StaffMember[] = [
    {
        name: "Ing. Kwame Mensah",
        role: "Managing Director",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
        bio: "Over 20 years of experience in civil engineering and mining infrastructure projects across West Africa."
    },
    {
        name: "Sarah Osei-Bonsu",
        role: "Head of Operations",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
        bio: "Expert in project management and operational efficiency, ensuring timely delivery within budget."
    },
    {
        name: "David Asante",
        role: "Technical Lead",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
        bio: "Specialist in structural integrity and safety compliance for mining systems."
    },
    {
        name: "Ama Darko",
        role: "HSE Manager",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
        bio: "Driving our zero-harm culture and maintaining elite safety standards on all sites."
    }
];

const Staff = () => {
    return (
        <section className="staff-section section">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Our Team</span>
                    <h2 className="section-title">Leadership & Expertise</h2>
                    <p className="section-subtitle">Meet the industry experts driving innovation and safety at Iconstruction.</p>
                </div>

                <div className="staff-grid">
                    {team.map((member, index) => (
                        <div key={index} className="staff-card">
                            <div className="staff-image-container">
                                <img src={member.image} alt={member.name} loading="lazy" />
                                <div className="staff-overlay">
                                    <div className="social-links">
                                        <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                                        <a href="#" aria-label="Email"><Mail size={20} /></a>
                                    </div>
                                </div>
                            </div>
                            <div className="staff-info">
                                <h3>{member.name}</h3>
                                <span className="staff-role">{member.role}</span>
                                <p className="staff-bio">{member.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Staff;

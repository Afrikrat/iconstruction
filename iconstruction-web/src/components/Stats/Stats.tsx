import { useEffect, useState, useRef } from 'react';
import './Stats.css';

interface StatItemProps {
    value: string;
    label: string;
    suffix?: string;
    prefix?: string;
}

const StatItem = ({ value, label, suffix = '', prefix = '' }: StatItemProps) => {
    const [count, setCount] = useState(0);
    const target = parseInt(value, 10);
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const duration = 2000;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [isVisible, target]);

    return (
        <div className="stat-item" ref={ref}>
            <div className="stat-value">
                {prefix}{count}{suffix}
            </div>
            <div className="stat-label">{label}</div>
        </div>
    );
};

const Stats = () => {
    const stats = [
        { value: "500", suffix: "M+", prefix: "$", label: "Project Value Delivered" },
        { value: "20", suffix: "+", label: "Years Operational Excellence" },
        { value: "100", suffix: "%", label: "Safety Compliance Record" },
        { value: "50", suffix: "+", label: "Government Contracts" }
    ];

    return (
        <section className="stats-section section">
            <div className="container">
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <StatItem key={index} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;

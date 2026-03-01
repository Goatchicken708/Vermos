'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SplashPage() {
    const router = useRouter();
    const [entered, setEntered] = useState(false);
    const [animating, setAnimating] = useState(false);

    useEffect(() => {
        // Entrance animation
        const t = setTimeout(() => setEntered(true), 300);
        return () => clearTimeout(t);
    }, []);

    const handleClick = () => {
        setAnimating(true);
        setTimeout(() => {
            router.push('/');
        }, 1800);
    };

    return (
        <div className={`splash-container ${animating ? 'splash-transitioning' : ''}`}>
            <div className={`splash-content ${entered ? 'splash-entered' : 'splash-hidden'} ${animating ? 'splash-animating' : ''}`}>
                <h1 className="splash-title">
                    PROJECT<br />VERMOS
                </h1>
                <div className="splash-subtitle-section">
                    <h2 className="splash-subtitle">Library For Devs</h2>
                    <button
                        className="splash-cta"
                        onClick={handleClick}
                    >
                        EXPLORE TOOLS
                    </button>
                </div>
            </div>

            {/* Floating particles */}
            <div className="splash-particles">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="splash-particle" style={{
                        left: `${15 + i * 15}%`,
                        animationDelay: `${i * 0.7}s`,
                        width: 4 + i * 2,
                        height: 4 + i * 2,
                    }} />
                ))}
            </div>
        </div>
    );
}

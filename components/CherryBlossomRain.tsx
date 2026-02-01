'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Petal {
    id: number;
    x: number;
    delay: number;
    duration: number;
    size: number;
    rotation: number;
    opacity: number;
}

export default function CherryBlossomRain() {
    const [petals, setPetals] = useState<Petal[]>([]);

    useEffect(() => {
        // Generate petals on client-side to avoid hydration mismatch
        const generatedPetals: Petal[] = Array.from({ length: 30 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            delay: Math.random() * 5,
            duration: 8 + Math.random() * 4,
            size: 8 + Math.random() * 12,
            rotation: Math.random() * 360,
            opacity: 0.4 + Math.random() * 0.4,
        }));
        setPetals(generatedPetals);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    className="absolute"
                    style={{
                        left: `${petal.x}%`,
                        top: '-20px',
                    }}
                    animate={{
                        y: ['0vh', '110vh'],
                        x: [0, 30, -20, 40, 0],
                        rotate: [petal.rotation, petal.rotation + 360, petal.rotation + 720],
                    }}
                    transition={{
                        duration: petal.duration,
                        repeat: Infinity,
                        delay: petal.delay,
                        ease: 'linear',
                    }}
                >
                    <svg
                        width={petal.size}
                        height={petal.size}
                        viewBox="0 0 24 24"
                        style={{ opacity: petal.opacity }}
                    >
                        {/* Cherry Blossom Petal Shape */}
                        <g>
                            {/* Five petals forming a cherry blossom */}
                            {[0, 72, 144, 216, 288].map((angle, i) => (
                                <ellipse
                                    key={i}
                                    cx="12"
                                    cy="12"
                                    rx="4"
                                    ry="8"
                                    fill="#FFB7C5"
                                    transform={`rotate(${angle} 12 12)`}
                                    style={{
                                        filter: 'drop-shadow(0 1px 2px rgba(255, 105, 180, 0.3))',
                                    }}
                                />
                            ))}
                            {/* Center of the flower */}
                            <circle cx="12" cy="12" r="2.5" fill="#FFE4E9" />
                            <circle cx="12" cy="12" r="1.5" fill="#FFC0CB" />
                        </g>
                    </svg>
                </motion.div>
            ))}
        </div>
    );
}

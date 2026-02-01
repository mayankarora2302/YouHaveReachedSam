'use client';

import { motion } from 'framer-motion';

interface GlitchEffectProps {
    children: React.ReactNode;
    isActive?: boolean;
    intensity?: 'low' | 'medium' | 'high';
}

export default function GlitchEffect({
    children,
    isActive = true,
    intensity = 'medium'
}: GlitchEffectProps) {
    const glitchVariants = {
        low: {
            x: [-1, 1, -1, 0],
            y: [-1, 1, -1, 0],
            textShadow: [
                '0 0 0 rgba(255,110,199,0)',
                '2px 0 0 rgba(255,110,199,0.3)',
                '-2px 0 0 rgba(110,199,255,0.3)',
                '0 0 0 rgba(255,110,199,0)',
            ],
        },
        medium: {
            x: [-2, 2, -2, 1, 0],
            y: [-2, 2, -1, 1, 0],
            textShadow: [
                '0 0 0 rgba(255,110,199,0)',
                '3px 0 0 rgba(255,110,199,0.5)',
                '-3px 0 0 rgba(110,199,255,0.5)',
                '2px 2px 0 rgba(255,110,199,0.3)',
                '0 0 0 rgba(255,110,199,0)',
            ],
        },
        high: {
            x: [-4, 4, -3, 2, -1, 0],
            y: [-3, 3, -2, 2, -1, 0],
            textShadow: [
                '0 0 0 rgba(255,110,199,0)',
                '5px 0 0 rgba(255,110,199,0.7)',
                '-5px 0 0 rgba(110,199,255,0.7)',
                '3px 3px 0 rgba(255,110,199,0.5)',
                '-3px -3px 0 rgba(110,199,255,0.5)',
                '0 0 0 rgba(255,110,199,0)',
            ],
        },
    };

    if (!isActive) {
        return <>{children}</>;
    }

    return (
        <motion.div
            animate={glitchVariants[intensity]}
            transition={{
                duration: 0.4,
                times: intensity === 'high' ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.33, 0.66, 1],
                repeat: Infinity,
                repeatDelay: intensity === 'high' ? 0.5 : 1,
            }}
        >
            {children}
        </motion.div>
    );
}

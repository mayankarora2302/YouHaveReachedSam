'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PASSKEY = '13102412';
const AUTH_KEY = 'the-connection-authenticated';

interface LoginGateProps {
    children: React.ReactNode;
}

export default function LoginGate({ children }: LoginGateProps) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [input, setInput] = useState('');
    const [showError, setShowError] = useState(false);
    const [attempts, setAttempts] = useState(0);
    const [particles, setParticles] = useState<Array<{ left: number; top: number; duration: number; delay: number }>>([]);

    useEffect(() => {
        // Check if user is already authenticated
        const auth = localStorage.getItem(AUTH_KEY);
        if (auth === 'true') {
            setIsAuthenticated(true);
        }

        // Generate particle positions only on client side to avoid hydration mismatch
        setParticles(
            Array.from({ length: 20 }, () => ({
                left: Math.random() * 100,
                top: Math.random() * 100,
                duration: 3 + Math.random() * 2,
                delay: Math.random() * 2,
            }))
        );
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (input === PASSKEY) {
            setIsAuthenticated(true);
            localStorage.setItem(AUTH_KEY, 'true');
        } else {
            setShowError(true);
            setAttempts(prev => prev + 1);
            setInput('');

            setTimeout(() => {
                setShowError(false);
            }, 2000);
        }
    };

    if (isAuthenticated) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-blush-900 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md"
            >
                {/* Misty Window Container */}
                <div className="glass-card p-8 backdrop-blur-xl bg-white/10 border-2 border-white/20 shadow-2xl">
                    {/* Terminal-style Header */}
                    <div className="mb-8 text-center">
                        <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="inline-block"
                        >
                            <h1 className="text-4xl font-handwritten text-white mb-2 neon-text" style={{ color: '#FF6EC7' }}>
                                The Connection
                            </h1>
                        </motion.div>
                        <p className="text-cream-100 font-typewriter text-sm">
                            {`> Searching for signal...`}
                        </p>
                    </div>

                    {/* Signal Waves Animation */}
                    <div className="flex justify-center mb-6 space-x-1">
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="w-1 bg-signal-weak rounded-full"
                                style={{ height: `${(i + 1) * 8}px` }}
                                animate={{
                                    backgroundColor: ['#808080', '#FFB347', '#808080'],
                                    height: [`${(i + 1) * 8}px`, `${(i + 1) * 12}px`, `${(i + 1) * 8}px`],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    delay: i * 0.1,
                                }}
                            />
                        ))}
                    </div>

                    {/* Passkey Input Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-cream-100 font-typewriter text-sm mb-2">
                                {`> Enter Secret Frequency:`}
                            </label>
                            <input
                                type="password"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-900/50 border-2 border-blush-500/50 rounded-lg 
                  text-white font-typewriter text-center text-lg tracking-widest
                  focus:outline-none focus:border-blush-400 focus:ring-2 focus:ring-blush-400/50
                  transition-all placeholder-slate-500"
                                placeholder="••••••••"
                                maxLength={8}
                                autoFocus
                            />
                        </div>

                        {/* Error Message with Glitch Effect */}
                        <AnimatePresence>
                            {showError && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                        textShadow: [
                                            '0 0 0px #FF6EC7',
                                            '2px 2px 4px #FF6EC7',
                                            '-2px -2px 4px #FF6EC7',
                                            '0 0 0px #FF6EC7',
                                        ],
                                    }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="text-neon-pink font-typewriter text-sm text-center animate-glitch"
                                >
                                    ⚠ SIGNAL LOST - INCORRECT FREQUENCY ⚠
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full py-3 bg-gradient-to-r from-blush-500 to-neon-pink 
                text-white font-typewriter font-bold rounded-lg shadow-lg
                hover:shadow-neon-pink transition-all duration-300"
                        >
                            {`> CONNECT`}
                        </motion.button>
                    </form>

                    {/* Attempts Counter */}
                    {attempts > 0 && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.6 }}
                            className="text-cream-200 font-typewriter text-xs text-center mt-4"
                        >
                            Failed attempts: {attempts}
                        </motion.p>
                    )}

                    {/* Atmospheric Text */}
                    <div className="mt-6 text-center">
                        <p className="text-cream-200/60 font-handwritten text-sm italic">
                            "Waiting for your signal..."
                        </p>
                    </div>
                </div>

                {/* Floating Particles Effect */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {particles.map((particle, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-blush-300/30 rounded-full"
                            style={{
                                left: `${particle.left}%`,
                                top: `${particle.top}%`,
                            }}
                            animate={{
                                y: [-20, -100],
                                opacity: [0, 1, 0],
                            }}
                            transition={{
                                duration: particle.duration,
                                repeat: Infinity,
                                delay: particle.delay,
                            }}
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

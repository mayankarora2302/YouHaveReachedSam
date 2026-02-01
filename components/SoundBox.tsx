'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';

interface SoundBoxProps {
    audioSrc: string;
    title?: string;
    description?: string;
}

export default function SoundBox({
    audioSrc,
    title = "Play Memory",
    description = "Listen to this moment"
}: SoundBoxProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { isPlaying, toggle, error } = useAudioPlayer(audioSrc, {
        volume: 0.7,
        loop: false,
    });

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed bottom-24 left-6 z-40"
        >
            <div className="relative">
                {/* Main Sound Box Button */}
                <motion.button
                    onClick={toggle}
                    onMouseEnter={() => setIsExpanded(true)}
                    onMouseLeave={() => setIsExpanded(false)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative w-16 h-16 rounded-xl shadow-2xl bg-gradient-to-br from-pink-500 to-pink-600 
            overflow-hidden border-2 border-pink-400 group"
                >
                    {/* Animated Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-pink-700 opacity-0 
            group-hover:opacity-100 transition-opacity" />

                    {/* Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {isPlaying ? (
                            <svg className="w-8 h-8 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24">
                                <rect x="6" y="4" width="4" height="16" rx="1" />
                                <rect x="14" y="4" width="4" height="16" rx="1" />
                            </svg>
                        ) : (
                            <svg className="w-8 h-8 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        )}
                    </div>

                    {/* Sound Wave Animation */}
                    {isPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center gap-1">
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="w-1 bg-white/30 rounded-full"
                                    animate={{
                                        height: ['20%', '60%', '20%'],
                                    }}
                                    transition={{
                                        duration: 0.6,
                                        repeat: Infinity,
                                        delay: i * 0.2,
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </motion.button>

                {/* Expanded Info */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="absolute left-full ml-3 top-1/2 -translate-y-1/2 
                bg-gray-900/95 backdrop-blur-sm px-4 py-3 rounded-lg
                border border-pink-400/30 shadow-xl whitespace-nowrap min-w-[200px]"
                        >
                            <p className="text-white font-handwritten text-sm mb-1">{title}</p>
                            <p className="text-pink-200/60 font-typewriter text-xs">{description}</p>

                            {error && (
                                <p className="text-red-400 text-xs mt-2">Audio unavailable</p>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Playing Indicator */}
                {isPlaying && (
                    <motion.div
                        className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"
                        animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                )}

                {/* Pulse Effect */}
                {isPlaying && (
                    <div className="absolute inset-0 pointer-events-none">
                        {[...Array(2)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute inset-0 border-2 border-pink-400/40 rounded-xl"
                                initial={{ opacity: 0, scale: 1 }}
                                animate={{ opacity: [0.5, 0], scale: [1, 1.8] }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: i * 1,
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </motion.div>
    );
}

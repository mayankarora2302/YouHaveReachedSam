'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';

interface OurSongPlayerProps {
    audioSrc?: string;
    dayNumber?: number;
}

export default function OurSongPlayer({
    audioSrc = '/assets/audio/The_Beatles_-_I_Will_Take_13_(mp3.pm).mp3',
    dayNumber = 1
}: OurSongPlayerProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { isPlaying, toggle, error } = useAudioPlayer(audioSrc, {
        volume: 0.5,
        loop: true,
    });

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="relative"
                onMouseEnter={() => setIsExpanded(true)}
                onMouseLeave={() => setIsExpanded(false)}
            >
                {/* Main Cassette Button */}
                <motion.button
                    onClick={toggle}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="cassette w-16 h-16 rounded-xl shadow-2xl flex items-center justify-center
            bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900
            border-2 border-slate-600 relative overflow-hidden group"
                    aria-label={isPlaying ? 'Pause Our Song' : 'Play Our Song'}
                >
                    {/* Cassette Tape Design */}
                    <div className="absolute inset-0 p-2">
                        {/* Two Reels */}
                        <div className="flex justify-between items-center h-full px-1">
                            <motion.div
                                animate={isPlaying ? { rotate: 360 } : {}}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                className="w-5 h-5 rounded-full border-2 border-cream-200 bg-slate-900"
                            >
                                <div className="w-2 h-2 bg-cream-200 rounded-full m-auto mt-1.5" />
                            </motion.div>
                            <motion.div
                                animate={isPlaying ? { rotate: 360 } : {}}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                className="w-5 h-5 rounded-full border-2 border-cream-200 bg-slate-900"
                            >
                                <div className="w-2 h-2 bg-cream-200 rounded-full m-auto mt-1.5" />
                            </motion.div>
                        </div>
                    </div>

                    {/* Play/Pause Icon Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                        {isPlaying ? (
                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <rect x="6" y="4" width="4" height="16" />
                                <rect x="14" y="4" width="4" height="16" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <polygon points="5,3 19,12 5,21" />
                            </svg>
                        )}
                    </div>

                    {/* Playing Indicator */}
                    {isPlaying && (
                        <motion.div
                            className="absolute -top-1 -right-1 w-3 h-3 bg-signal-strong rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        />
                    )}
                </motion.button>

                {/* Expanded Label */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 
                bg-slate-800/95 backdrop-blur-sm px-4 py-2 rounded-lg
                border border-blush-400/30 shadow-xl whitespace-nowrap"
                        >
                            <p className="text-cream-100 font-handwritten text-sm">
                                Our Song
                            </p>
                            <p className="text-cream-300/60 font-typewriter text-xs">
                                {isPlaying ? 'Now Playing...' : 'Click to play'}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Error Message */}
                {error && (
                    <div className="absolute bottom-full mb-2 right-0 bg-red-500/90 text-white 
            text-xs px-3 py-1 rounded font-typewriter whitespace-nowrap">
                        Audio unavailable
                    </div>
                )}

                {/* Sound Waves Effect */}
                {isPlaying && (
                    <div className="absolute -inset-2 pointer-events-none">
                        {[...Array(3)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute inset-0 border-2 border-blush-400/20 rounded-xl"
                                initial={{ opacity: 0, scale: 1 }}
                                animate={{ opacity: [0.5, 0], scale: [1, 1.5] }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: i * 0.6,
                                }}
                            />
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
}

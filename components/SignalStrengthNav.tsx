'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VALENTINE_DAYS, isDayUnlocked, getTimeUntilUnlock } from '@/utils/dateManager';
import { useProgress } from '@/hooks/useProgress';

export default function SignalStrengthNav() {
    const pathname = usePathname();
    const { progress } = useProgress();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null; // Prevent hydration mismatch
    }

    const signalStrength = progress.signalStrength;

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 bg-cream-50/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo / Title */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <h1 className="text-2xl font-handwritten text-blush-600 group-hover:text-blush-500 transition-colors">
                            The Connection
                        </h1>
                    </Link>

                    {/* Signal Strength Indicator */}
                    <div className="flex items-center space-x-4">
                        {/* Signal Bars */}
                        <div className="flex items-end space-x-1" title={`Signal Strength: ${signalStrength}/5`}>
                            {[1, 2, 3, 4, 5].map((bar) => (
                                <motion.div
                                    key={bar}
                                    className={`signal-bar ${bar <= signalStrength ? 'active' : ''}`}
                                    style={{ height: `${bar * 4 + 8}px` }}
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ delay: bar * 0.1 }}
                                />
                            ))}
                        </div>

                        {/* Signal Text */}
                        <div className="hidden sm:block">
                            <p className="text-xs font-typewriter text-slate-600">
                                {signalStrength === 0 && 'Searching...'}
                                {signalStrength > 0 && signalStrength < 3 && 'Weak Signal'}
                                {signalStrength >= 3 && signalStrength < 5 && 'Growing Stronger'}
                                {signalStrength === 5 && 'Full Signal ♥'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Days Navigation */}
                <div className="mt-4 flex items-center space-x-2 overflow-x-auto custom-scrollbar pb-2">
                    {VALENTINE_DAYS.map((day) => {
                        const unlocked = isDayUnlocked(day.dayNumber);
                        const isActive = pathname === `/day/${day.dayNumber}`;
                        const isCompleted = progress.completedDays?.includes(day.dayNumber) ?? false;

                        return (
                            <motion.div
                                key={day.dayNumber}
                                whileHover={unlocked ? { scale: 1.05 } : {}}
                                className="relative flex-shrink-0"
                            >
                                {unlocked ? (
                                    <Link
                                        href={`/day/${day.dayNumber}`}
                                        className={`
                      block px-4 py-2 rounded-lg font-typewriter text-sm transition-all
                      ${isActive
                                                ? 'bg-blush-500 text-white shadow-lg'
                                                : 'bg-white/60 text-slate-700 hover:bg-blush-100 border border-slate-200'
                                            }
                    `}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <span>{day.date}</span>
                                            {isCompleted && (
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                        </div>
                                        <div className="text-xs opacity-75 mt-0.5">{day.theme}</div>
                                    </Link>
                                ) : (
                                    <div
                                        className="px-4 py-2 rounded-lg bg-slate-300/40 text-slate-400 
                      font-typewriter text-sm cursor-not-allowed relative group"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <span>{day.date}</span>
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div className="text-xs opacity-75 mt-0.5">{day.theme}</div>

                                        {/* Tooltip */}
                                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 
                      opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                            <div className="bg-slate-800 text-white text-xs px-3 py-2 rounded whitespace-nowrap">
                                                <div className="animate-static">Signal too weak...</div>
                                                <div className="mt-1">Unlocks in {getTimeUntilUnlock(day.dayNumber)}</div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}

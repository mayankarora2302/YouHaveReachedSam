'use client';

import { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import SoundBox from '@/components/SoundBox';
import OurSongPlayer from '@/components/OurSongPlayer';
import * as THREE from 'three';

// Cherry Blossom Background (reused from Day 1)
function CherryBlossomBackground() {
    const ref = useRef<THREE.Points>(null);
    const count = 300;

    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = Math.random() * 10 + 5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#FFB9CB"
                size={0.12}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.6}
            />
        </Points>
    );
}

// Flip Phone Component
function FlipPhone() {
    const [callState, setCallState] = useState<'idle' | 'ringing' | 'connected' | 'ended'>('idle');
    const [showLetter, setShowLetter] = useState(false);
    const [letterText, setLetterText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const fullLetter = `Heyy baby gurll, Happy valentine's day and....I don't really know what to write in this letter bcs I don't really believe that we need a valentines day, bcs everyday is a valentine's with you but we DO have valentine's day and I believe that we should celebrate love to the best of our abilities, I found these ppl on insta who started a buisness of making custom websites for people who want to celebrate with their partner but the goddamn distance cut their legs out, so don't think that this website is my masterpiece, now coming to the real thing....Happy Valentine's day sona, I love you soo soo muchh this is our first valentine's day together and I don't really know why we never did it last year but I really wish we could be together, I wanted to use this opportunity as a way of telling you how much you mean to me, you've changed the soul of my being, you .ake me feel like the poem and not the post, you make me feel like I would do anything for the world, and you knowww....for a person like me-yk therapist person-I always thought that I could navigate my own feelings but turns out I couldn't but you could....thank you and I just want you to know that no matter what, I want you to be my valentine forever and everr, and maybe not in the near future but I also wanna celebrate a valentine's day together, I also wanna go out on one of those adventures and give you better gifts in person and sweep you off your feet. Thank you sona, for everything you've done for me and a happy valentine's day, I hope we get to celebrate all of them together, I love you so much💝💖

By Prewitt Arya`;

    const answerCall = () => {
        setCallState('ringing');

        // Ring animation
        setTimeout(() => {
            setCallState('connected');

            // After "call", show letter
            setTimeout(() => {
                setCallState('ended');
                setShowLetter(true);
                setIsTyping(true);

                // Typewriter effect
                let index = 0;
                const typeInterval = setInterval(() => {
                    if (index < fullLetter.length) {
                        setLetterText(fullLetter.slice(0, index + 1));
                        index++;
                    } else {
                        clearInterval(typeInterval);
                        setIsTyping(false);
                    }
                }, 30);
            }, 3000);
        }, 2000);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
                {callState === 'idle' && (
                    <motion.div
                        key="phone"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="phone-screen bg-gradient-to-b from-slate-300 to-slate-400 rounded-2xl p-8 shadow-2xl border-4 border-slate-600 mx-auto"
                        style={{ maxWidth: '300px' }}
                    >
                        {/* Phone Screen */}
                        <div className="bg-gradient-to-b from-slate-100 to-slate-200 rounded-lg p-6 mb-4 min-h-64 flex flex-col items-center justify-center">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="mb-4"
                            >
                                <span className="text-6xl">📞</span>
                            </motion.div>
                            <p className="font-typewriter text-slate-700 mb-2">Incoming Call...</p>
                            <p className="font-handwritten text-2xl text-blush-600 mb-4">Your Love</p>

                            <button
                                onClick={answerCall}
                                className="vintage-btn"
                            >
                                Answer
                            </button>
                        </div>

                        {/* Phone Buttons */}
                        <div className="grid grid-cols-3 gap-2">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'].map((num) => (
                                <div
                                    key={num}
                                    className="bg-slate-600 text-white rounded h-10 flex items-center justify-center font-typewriter text-sm"
                                >
                                    {num}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {callState === 'ringing' && (
                    <motion.div
                        key="ringing"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: [0.9, 1.1, 0.9] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                        className="phone-screen bg-gradient-to-b from-slate-300 to-slate-400 rounded-2xl p-8 shadow-2xl border-4 border-slate-600 mx-auto"
                        style={{ maxWidth: '300px' }}
                    >
                        <div className="bg-gradient-to-b from-slate-100 to-slate-200 rounded-lg p-6 min-h-64 flex items-center justify-center">
                            <div className="text-center">
                                <span className="text-6xl mb-4 block">📞</span>
                                <p className="font-typewriter text-slate-700 animate-pulse">Connecting...</p>
                            </div>
                        </div>
                    </motion.div>
                )}

                {callState === 'connected' && (
                    <motion.div
                        key="connected"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="phone-screen bg-gradient-to-b from-slate-300 to-slate-400 rounded-2xl p-8 shadow-2xl border-4 border-slate-600 mx-auto"
                        style={{ maxWidth: '300px' }}
                    >
                        <div className="bg-gradient-to-b from-slate-100 to-slate-200 rounded-lg p-6 min-h-64 flex items-center justify-center">
                            <div className="text-center">
                                <span className="text-6xl mb-4 block">♥</span>
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="font-handwritten text-3xl text-blush-600"
                                >
                                    "I love you"
                                </motion.p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {showLetter && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12"
                >
                    {/* Cherry Blossom Canvas Background */}
                    <div className="absolute inset-0 -z-10 opacity-30">
                        <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
                            <ambientLight intensity={0.5} />
                            <CherryBlossomBackground />
                        </Canvas>
                    </div>

                    {/* Letter */}
                    <div className="glass-card p-12 max-w-3xl mx-auto">
                        <pre className="font-handwritten text-lg text-slate-800 whitespace-pre-wrap leading-relaxed">
                            {letterText}
                            {isTyping && <span className="animate-pulse">|</span>}
                        </pre>
                    </div>

                    {!isTyping && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="text-center mt-8"
                        >
                            <a
                                href="/"
                                className="inline-block vintage-btn text-xl px-12 py-4"
                            >
                                Hang up and go see them ♥
                            </a>
                        </motion.div>
                    )}
                </motion.div>
            )}
        </div>
    );
}

// Together Since Timer Component
function TogetherSinceTimer() {
    const [timeElapsed, setTimeElapsed] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const startDate = new Date('2025-01-01T00:00:00');

        const updateTimer = () => {
            const now = new Date();
            const diff = now.getTime() - startDate.getTime();

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            setTimeElapsed({ days, hours, minutes, seconds });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 max-w-3xl mx-auto mb-8 bg-gradient-to-br from-sakura-50 to-blush-100"
        >
            <h3 className="text-3xl font-handwritten text-sakura-600 mb-6 text-center">
                Together Since January 1st, 2025 ♥
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center bg-white/50 rounded-lg p-4">
                    <motion.div
                        key={timeElapsed.days}
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        className="text-4xl font-bold text-sakura-600 mb-1"
                    >
                        {timeElapsed.days}
                    </motion.div>
                    <div className="text-sm font-typewriter text-slate-600">Days</div>
                </div>
                <div className="text-center bg-white/50 rounded-lg p-4">
                    <motion.div
                        key={timeElapsed.hours}
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        className="text-4xl font-bold text-sakura-600 mb-1"
                    >
                        {timeElapsed.hours}
                    </motion.div>
                    <div className="text-sm font-typewriter text-slate-600">Hours</div>
                </div>
                <div className="text-center bg-white/50 rounded-lg p-4">
                    <motion.div
                        key={timeElapsed.minutes}
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        className="text-4xl font-bold text-sakura-600 mb-1"
                    >
                        {timeElapsed.minutes}
                    </motion.div>
                    <div className="text-sm font-typewriter text-slate-600">Minutes</div>
                </div>
                <div className="text-center bg-white/50 rounded-lg p-4">
                    <motion.div
                        key={timeElapsed.seconds}
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        className="text-4xl font-bold text-sakura-600 mb-1"
                    >
                        {timeElapsed.seconds}
                    </motion.div>
                    <div className="text-sm font-typewriter text-slate-600">Seconds</div>
                </div>
            </div>
            <p className="text-center font-handwritten text-lg text-slate-700 mt-6 italic">
                Every second with you is a treasure ✨
            </p>
        </motion.div>
    );
}

export default function Day8ValentineDay() {
    return (
        <div className="space-y-12 relative">
            {/* Sound Box */}
            <SoundBox
                audioSrc="/assets/audio/The_Beatles_-_I_Will_Take_13_(mp3.pm).mp3"
                title="I Will"
                description="The Beatles"
            />

            {/* Our Song Player */}
            <OurSongPlayer audioSrc="/assets/audio/The_Beatles_-_I_Will_Take_13_(mp3.pm).mp3" dayNumber={8} />

            {/* Together Since Timer */}
            <TogetherSinceTimer />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="polaroid mx-auto" style={{ maxWidth: '400px' }}>
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/FB34A115-1F56-46A6-AB5E-1C1675917B15.JPG"
                            alt="Us"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Forever</p>
                </div>
            </motion.div>

            {/* Intro */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 text-center max-w-2xl mx-auto"
            >
                <h2 className="text-4xl font-handwritten text-pink-600 mb-4">
                    The Final Call
                </h2>
                <p className="font-typewriter text-gray-700 leading-relaxed">
                    After all the days we've journeyed together, there's one more thing to say...
                </p>
            </motion.div>

            {/* Flip Phone Experience */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <FlipPhone />
            </motion.div>
        </div>
    );
}

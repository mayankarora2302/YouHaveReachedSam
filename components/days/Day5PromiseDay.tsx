'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import SoundBox from '@/components/SoundBox';

// Rhythm Game Component
function RhythmGame() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [score, setScore] = useState(0);
    const [fallingNotes, setFallingNotes] = useState<Array<{ id: number; lane: number; y: number }>>([]);
    const [gameOver, setGameOver] = useState(false);
    const [perfect, setPerfect] = useState(false);
    const nextNoteId = useRef(0);

    const lanes = ['A', 'S', 'D', 'F'];
    const targetY = 400; // Y position where notes should be hit

    useEffect(() => {
        if (!isPlaying || gameOver) return;

        // Spawn notes
        const spawnInterval = setInterval(() => {
            const newNote = {
                id: nextNoteId.current++,
                lane: Math.floor(Math.random() * 4),
                y: 0,
            };
            setFallingNotes(prev => [...prev, newNote]);
        }, 1000);

        // Move notes down
        const moveInterval = setInterval(() => {
            setFallingNotes(prev => {
                const updated = prev.map(note => ({ ...note, y: note.y + 5 }));
                // Remove notes that passed the target
                return updated.filter(note => note.y < 500);
            });
        }, 50);

        return () => {
            clearInterval(spawnInterval);
            clearInterval(moveInterval);
        };
    }, [isPlaying, gameOver]);

    const handleKeyPress = (laneIndex: number) => {
        if (!isPlaying) return;

        // Find notes in this lane near the target
        const notesInLane = fallingNotes.filter(n => n.lane === laneIndex);
        const closestNote = notesInLane.find(n => Math.abs(n.y - targetY) < 50);

        if (closestNote) {
            // Hit!
            setScore(prev => prev + 10);
            setFallingNotes(prev => prev.filter(n => n.id !== closestNote.id));

            // Check if perfect score
            if (score + 10 >= 100) {
                setGameOver(true);
                setPerfect(true);
            }
        }
    };

    const startGame = () => {
        setIsPlaying(true);
        setScore(0);
        setFallingNotes([]);
        setGameOver(false);
        setPerfect(false);
        nextNoteId.current = 0;
    };

    return (
        <div className="glass-card p-8 max-w-3xl mx-auto bg-gradient-to-br from-slate-800 to-slate-900 text-white">
            <h3 className="text-3xl font-handwritten text-neon-pink mb-2 text-center">
                Rhythm of Us
            </h3>
            <p className="text-sm font-typewriter text-cream-200 mb-6 text-center">
                Hit the keys in rhythm with your heart
            </p>

            {!isPlaying && !gameOver ? (
                <div className="text-center">
                    <button onClick={startGame} className="vintage-btn">
                        Start Playing 🎵
                    </button>
                </div>
            ) : gameOver && perfect ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center bg-green-500/20 border-2 border-green-400 rounded-lg p-6"
                >
                    <h4 className="text-2xl font-handwritten text-green-400 mb-2">
                        Perfect Rhythm! 🎵
                    </h4>
                    <p className="font-typewriter text-sm text-green-300">
                        We're in sync, just like always.
                    </p>
                </motion.div>
            ) : (
                <>
                    {/* Score */}
                    <div className="text-center mb-4">
                        <span className="text-2xl font-typewriter text-neon-pink">
                            Score: {score}
                        </span>
                    </div>

                    {/* Game Area */}
                    <div className="relative h-[500px] bg-slate-900/50 rounded-lg overflow-hidden">
                        {/* Lanes */}
                        <div className="absolute inset-0 flex">
                            {lanes.map((_, i) => (
                                <div key={i} className="flex-1 border-r border-slate-700" />
                            ))}
                        </div>

                        {/* Target Line */}
                        <div
                            className="absolute left-0 right-0 h-1 bg-neon-pink opacity-50"
                            style={{ top: `${targetY}px` }}
                        />

                        {/* Falling Notes */}
                        {fallingNotes.map(note => (
                            <motion.div
                                key={note.id}
                                className="absolute w-20 h-8 bg-blush-500 rounded-lg border-2 border-blush-300"
                                style={{
                                    left: `${note.lane * 25}%`,
                                    top: `${note.y}px`,
                                }}
                            />
                        ))}
                    </div>

                    {/* Keys */}
                    <div className="grid grid-cols-4 gap-4 mt-4">
                        {lanes.map((key, i) => (
                            <button
                                key={key}
                                onClick={() => handleKeyPress(i)}
                                className="py-4 bg-slate-700 hover:bg-blush-500 border-2 border-slate-600 
                  rounded-lg font-typewriter text-2xl transition-colors active:scale-95"
                            >
                                {key}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

// Mixtape Generator
function MixtapeGenerator() {
    const [songs, setSongs] = useState<string[]>(['', '', '', '', '']);
    const [showTape, setShowTape] = useState(false);

    const handleGenerate = () => {
        if (songs.filter(s => s.trim()).length >= 3) {
            setShowTape(true);
        }
    };

    return (
        <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-handwritten text-blush-600 mb-4 text-center">
                Create Our Mixtape
            </h3>
            <p className="text-sm font-typewriter text-slate-600 mb-6 text-center">
                List 5 songs that remind you of us
            </p>

            <div className="space-y-3 mb-6">
                {songs.map((song, i) => (
                    <input
                        key={i}
                        type="text"
                        value={song}
                        onChange={(e) => {
                            const newSongs = [...songs];
                            newSongs[i] = e.target.value;
                            setSongs(newSongs);
                        }}
                        placeholder={`Track ${i + 1}...`}
                        className="w-full px-4 py-3 rounded-lg border-2 border-blush-300 
              focus:border-blush-400 focus:outline-none font-typewriter
              bg-white/80"
                    />
                ))}
            </div>

            <button
                onClick={handleGenerate}
                className="vintage-btn w-full mb-6"
                disabled={songs.filter(s => s.trim()).length < 3}
            >
                Generate Mixtape
            </button>

            {showTape && (
                <motion.div
                    initial={{ opacity: 0, rotateY: 90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    className="relative"
                >
                    {/* Cassette Tape SVG */}
                    <motion.svg
                        viewBox="0 0 400 250"
                        className="w-full max-w-md mx-auto"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    >
                        {/* Cassette Body */}
                        <rect x="20" y="40" width="360" height="170" rx="10" fill="#343A40" />
                        <rect x="40" y="60" width="320" height="130" rx="5" fill="#495057" />

                        {/* Label Area */}
                        <rect x="60" y="80" width="280" height="90" fill="#FFF9ED" rx="3" />

                        {/* Reels */}
                        <circle cx="120" cy="125" r="30" fill="#212529" stroke="#6C757D" strokeWidth="3" />
                        <circle cx="280" cy="125" r="30" fill="#212529" stroke="#6C757D" strokeWidth="3" />

                        {/* Center Teeth */}
                        {[...Array(8)].map((_, i) => (
                            <rect key={i} x={165 + i * 8} y="115" width="4" height="20" fill="#495057" />
                        ))}
                    </motion.svg>

                    {/* Handwritten Label */}
                    <div className="mt-4 text-center">
                        <p className="font-handwritten text-lg text-blush-600 mb-2">
                            "I promise to always listen"
                        </p>
                        <div className="bg-cream-100 p-4 rounded-lg border-2 border-blush-300 max-w-md mx-auto">
                            {songs.filter(s => s.trim()).map((song, i) => (
                                <p key={i} className="font-handwritten text-sm text-slate-700">
                                    {i + 1}. {song}
                                </p>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

export default function Day5PromiseDay() {
    return (
        <div className="space-y-12">
            <SoundBox
                audioSrc="/assets/audio/The_Beatles_-_I_Will_Take_13_(mp3.pm).mp3"
                title="I Will"
                description="The Beatles"
            />

            {/* Promise Day Message */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 max-w-2xl mx-auto bg-gradient-to-br from-purple-50 to-pink-100 border-2 border-purple-300"
            >
                <div className="text-center mb-4">
                    <span className="text-6xl">🌟</span>
                </div>
                <div className="font-handwritten text-lg text-slate-800 leading-relaxed space-y-3">
                    <p>Hayy baby gurll,</p>
                    <p>Happy promise day, and for oncee I can actually celebrate the promises I wanna make and also</p>
                    <p>I wanna promis you that no matter what I'll always stay and bevery leave</p>
                    <p>I promise to always get you what you need</p>
                    <p>I promise to be the best version of myself for you and I promise to keep you happy.</p>
                    <p className="text-purple-600 font-bold">I love youu</p>
                    <p>Byeee 🌟♥️</p>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
            >
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/68A002CE-F20B-4FAA-AB81-151E1CEBDD38.JPG"
                            alt="Promise"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Our Promise</p>
                </div>
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/692F3C1A-7F08-4422-8F8B-F21BFA58796C.JPG"
                            alt="Together"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">In Sync</p>
                </div>
            </motion.div>

            {/* Intro */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 text-center max-w-2xl mx-auto bg-gradient-to-br from-gray-100 to-pink-50"
            >
                <p className="font-typewriter text-gray-700 leading-relaxed">
                    Like a mixtape traded between friends, a promise is a melody we play for each other—
                    a rhythm that only we know.
                </p>
            </motion.div>

            {/* Rhythm Game */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <RhythmGame />
            </motion.div>

            {/* Mixtape Generator */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <MixtapeGenerator />
            </motion.div>
        </div>
    );
}

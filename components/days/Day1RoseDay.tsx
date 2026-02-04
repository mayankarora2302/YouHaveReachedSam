'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import Image from 'next/image';
import SoundBox from '@/components/SoundBox';

// Cherry Blossom Particles Component
function CherryBlossomParticles() {
    const ref = useRef<THREE.Points>(null);
    const count = 500;

    // Generate random positions for petals
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20; // x
        positions[i * 3 + 1] = Math.random() * 10 + 5; // y (start high)
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20; // z

        velocities[i * 3] = (Math.random() - 0.5) * 0.02; // x velocity
        velocities[i * 3 + 1] = -0.01 - Math.random() * 0.02; // y velocity (falling)
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01; // z velocity
    }

    useFrame(() => {
        if (!ref.current) return;

        const positions = ref.current.geometry.attributes.position.array as Float32Array;

        for (let i = 0; i < count; i++) {
            // Update positions
            positions[i * 3] += velocities[i * 3]; // x
            positions[i * 3 + 1] += velocities[i * 3 + 1]; // y
            positions[i * 3 + 2] += velocities[i * 3 + 2]; // z

            // Reset if fallen too low
            if (positions[i * 3 + 1] < -5) {
                positions[i * 3 + 1] = 10;
                positions[i * 3] = (Math.random() - 0.5) * 20;
                positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
            }

            // Gentle swaying
            positions[i * 3] += Math.sin(Date.now() * 0.001 + i) * 0.001;
        }

        ref.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#FFB9CB"
                size={0.15}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.8}
            />
        </Points>
    );
}

// Virtual Bouquet Component
function VirtualBouquet() {
    const [words, setWords] = useState<string[]>(['', '', '', '', '']);
    const [showPoster, setShowPoster] = useState(false);

    const handleWordChange = (index: number, value: string) => {
        const newWords = [...words];
        newWords[index] = value.slice(0, 20); // Limit word length
        setWords(newWords);
    };

    const handleGenerate = () => {
        if (words.filter(w => w.trim()).length >= 3) {
            setShowPoster(true);
        }
    };

    const handleDownload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 1000;
        const ctx = canvas.getContext('2d');

        if (ctx) {
            ctx.fillStyle = '#FFF9ED';
            ctx.fillRect(0, 0, 800, 1000);

            ctx.fillStyle = '#FF8BA8';
            ctx.font = 'bold 48px serif';
            ctx.textAlign = 'center';
            ctx.fillText('My Bouquet for You', 400, 80);

            const validWords = words.filter(w => w.trim());
            validWords.forEach((word, i) => {
                const x = 150 + i * 120;
                const y = 900;

                ctx.strokeStyle = '#8BA58B';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, 300);
                ctx.stroke();

                ctx.fillStyle = ['#FFB9CB', '#FF8BA8', '#FFA2BA', '#FF6B8F', '#FFD1DC'][i % 5];
                ctx.beginPath();
                ctx.arc(x, 280, 40, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#343A40';
                ctx.font = 'italic 20px serif';
                ctx.save();
                ctx.translate(x - 30, y - 50);
                ctx.rotate(-Math.PI / 2);
                ctx.fillText(word, 0, 0);
                ctx.restore();
            });

            const link = document.createElement('a');
            link.download = 'my-bouquet.png';
            link.href = canvas.toDataURL();
            link.click();
        }
    };

    return (
        <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-handwritten text-pink-600 mb-4 text-center">
                Create Your Virtual Bouquet
            </h3>
            <p className="text-sm font-typewriter text-gray-600 mb-6 text-center">
                Describe your partner in 5 words. Each word becomes a flower.
            </p>

            <div className="space-y-3 mb-6">
                {words.map((word, index) => (
                    <input
                        key={index}
                        type="text"
                        value={word}
                        onChange={(e) => handleWordChange(index, e.target.value)}
                        placeholder={`Word ${index + 1}...`}
                        className="w-full px-4 py-3 rounded-lg border-2 border-pink-300 
              focus:border-pink-400 focus:outline-none font-handwritten text-lg
              bg-white/80"
                    />
                ))}
            </div>

            <button
                onClick={handleGenerate}
                disabled={words.filter(w => w.trim()).length < 3}
                className="vintage-btn w-full mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Generate Bouquet
            </button>

            {showPoster && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <div className="bg-orange-100 p-8 rounded-lg mb-4 border-2 border-pink-300">
                        <h4 className="text-3xl font-handwritten text-pink-600 mb-6">My Bouquet for You</h4>
                        <div className="flex justify-center items-end space-x-4">
                            {words.filter(w => w.trim()).map((word, i) => (
                                <div key={i} className="text-center">
                                    <div
                                        className="w-12 h-12 rounded-full mx-auto mb-2"
                                        style={{ backgroundColor: ['#FFB9CB', '#FF8BA8', '#FFA2BA', '#FF6B8F', '#FFD1DC'][i % 5] }}
                                    />
                                    <div className="w-1 h-32 bg-green-500 mx-auto mb-2" />
                                    <p className="font-handwritten text-sm text-gray-700 -rotate-90 mt-8">
                                        {word}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button
                        onClick={handleDownload}
                        className="vintage-btn"
                    >
                        Download Poster
                    </button>
                </motion.div>
            )}
        </div>
    );
}

export default function Day1RoseDay() {
    return (
        <div className="space-y-12">
            {/* Sound Box */}
            <SoundBox
                audioSrc="/assets/audio/DS_Drake_-_Passion_Fruit_TEEMID_Liz_Loughrey_Cover_(mp3.pm).mp3"
                title="Passion Fruit"
                description="Drake Cover"
            />

            {/* Rose Day Message */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 max-w-2xl mx-auto bg-gradient-to-br from-pink-50 to-rose-100 border-2 border-pink-300"
            >
                <div className="text-center mb-4">
                    <span className="text-6xl">🌹</span>
                </div>
                <div className="font-handwritten text-lg text-slate-800 leading-relaxed space-y-3">
                    <p>Heyy bbg, Happy Rose dayy</p>
                    <p>Nothing special todayy js a digital rose cuz you can't be here for the rose🙄</p>
                    <p>But whatever</p>
                    <p className="text-pink-600 font-bold text-xl">I love youu 💖</p>
                </div>
            </motion.div>

            {/* Photo Display */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
            >
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/01153615-8224-43C8-A621-86C1C42BAC67.JPG"
                            alt="Memory 1"
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">First Moments</p>
                </div>
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/0B6F13C6-5328-41F1-A86A-8B7A6D51EAAB.JPG"
                            alt="Memory 2"
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Sweet Smiles</p>
                </div>
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/188F26FD-7DFF-49D6-B9B2-7A733FB425DE.JPG"
                            alt="Memory 3"
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Beautiful Day</p>
                </div>
            </motion.div>

            {/* Cherry Blossom Canvas */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="w-full h-[500px] rounded-xl overflow-hidden shadow-2xl bg-gradient-to-b from-pink-50 to-orange-100"
            >
                <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
                    <ambientLight intensity={0.5} />
                    <CherryBlossomParticles />
                </Canvas>
            </motion.div>

            {/* Description */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-6 text-center max-w-2xl mx-auto"
            >
                <p className="font-typewriter text-gray-700 leading-relaxed">
                    Meet me at midnight
                    When the stars share their plight
                    When the moon, falls in love with the seas
                    And when the soul loses it sight
                    Meet me at sunset
                    When the sunflower, looks upon the daystar
                    When the fairy meets the fae
                    When the Heavens flame, yearns for the past day
                    Meet me at dawn
                    Where the moon goes for a rest
                    Where the sun shines above our heads
                    Meet me in your heart, where my love is unforgettable

                </p>
            </motion.div>

            {/* Virtual Bouquet Feature */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <VirtualBouquet />
            </motion.div>
        </div>
    );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import SoundBox from '@/components/SoundBox';

// Stitch the Heart Grid Game
function StitchHeartGame() {
    const gridSize = 10;
    const [stitched, setStitched] = useState<Set<string>>(new Set());

    const heartPattern = new Set([
        '1-2', '1-3', '1-6', '1-7',
        '2-1', '2-2', '2-3', '2-4', '2-5', '2-6', '2-7', '2-8',
        '3-1', '3-2', '3-3', '3-4', '3-5', '3-6', '3-7', '3-8',
        '4-2', '4-3', '4-4', '4-5', '4-6', '4-7',
        '5-3', '5-4', '5-5', '5-6',
        '6-4', '6-5',
    ]);

    const handleCellClick = (row: number, col: number) => {
        const key = `${row}-${col}`;
        const newStitched = new Set(stitched);

        if (newStitched.has(key)) {
            newStitched.delete(key);
        } else {
            newStitched.add(key);
        }

        setStitched(newStitched);
    };

    const isComplete = heartPattern.size > 0 &&
        Array.from(heartPattern).every(cell => stitched.has(cell));

    return (
        <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-handwritten text-pink-600 mb-4 text-center">
                Stitch the Heart
            </h3>
            <p className="text-sm font-typewriter text-gray-600 mb-6 text-center">
                Click the squares to stitch a pattern. Can you find the heart?
            </p>

            <div
                className="grid gap-2 mx-auto mb-6 p-6 bg-orange-100 rounded-lg"
                style={{
                    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                    width: 'fit-content',
                }}
            >
                {Array.from({ length: gridSize }).map((_, row) =>
                    Array.from({ length: gridSize }).map((_, col) => {
                        const key = `${row}-${col}`;
                        const isStitched = stitched.has(key);

                        return (
                            <motion.button
                                key={key}
                                onClick={() => handleCellClick(row, col)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className={`
                  w-10 h-10 border-2 rounded transition-all
                  ${isStitched
                                        ? 'bg-pink-500 border-pink-600'
                                        : 'bg-white border-gray-300 hover:border-pink-300'
                                    }
                `}
                            />
                        );
                    })
                )}
            </div>

            {isComplete && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center bg-green-100 border-2 border-green-400 rounded-lg p-4"
                >
                    <h4 className="text-xl font-handwritten text-green-800 mb-2">
                        Perfect Stitches! ♥
                    </h4>
                    <p className="font-typewriter text-sm text-green-700">
                        Every stitch, woven with love.
                    </p>
                </motion.div>
            )}

            <button
                onClick={() => setStitched(new Set())}
                className="mt-4 px-6 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 
          font-typewriter rounded-lg transition-colors w-full"
            >
                Clear Pattern
            </button>
        </div>
    );
}

// Comfort Kit Packer
function ComfortKitPacker() {
    const [packedItems, setPackedItems] = useState<string[]>([]);

    const availableItems = [
        { id: 'hoodie', name: 'Cozy Hoodie', emoji: '🧥' },
        { id: 'book', name: 'Favorite Book', emoji: '📚' },
        { id: 'cat', name: 'Plush Cat', emoji: '🐱' },
        { id: 'tea', name: 'Warm Tea', emoji: '🍵' },
        { id: 'blanket', name: 'Soft Blanket', emoji: '🛋️' },
        { id: 'headphones', name: 'Headphones', emoji: '🎧' },
    ];

    const toggleItem = (id: string) => {
        if (packedItems.includes(id)) {
            setPackedItems(packedItems.filter(i => i !== id));
        } else {
            setPackedItems([...packedItems, id]);
        }
    };

    return (
        <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-handwritten text-pink-600 mb-4 text-center">
                Pack Your Comfort Kit
            </h3>
            <p className="text-sm font-typewriter text-gray-600 mb-6 text-center">
                Choose items that bring you comfort
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {availableItems.map((item) => (
                    <motion.button
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`
              p-4 rounded-lg border-2 transition-all
              ${packedItems.includes(item.id)
                                ? 'bg-pink-100 border-pink-400 shadow-lg'
                                : 'bg-white border-gray-300 hover:border-pink-300'
                            }
            `}
                    >
                        <div className="text-4xl mb-2">{item.emoji}</div>
                        <div className="font-typewriter text-sm text-gray-700">{item.name}</div>
                    </motion.button>
                ))}
            </div>

            {packedItems.length >= 3 && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-br from-pink-50 to-orange-100 p-6 rounded-lg border-2 border-pink-400"
                >
                    <div className="text-center mb-4">
                        <h4 className="text-xl font-handwritten text-pink-600 mb-2">
                            Virtual Hug Ticket
                        </h4>
                        <div className="text-xs font-typewriter text-gray-500 mb-4">
                            ✂ - - - - - - - - - - - - - - - - - - ✂
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded shadow-lg border-2 border-dashed border-pink-300">
                        <p className="font-typewriter text-center text-lg text-gray-800">
                            🎫 ONE (1) HUG 🎫
                        </p>
                        <p className="font-typewriter text-center text-xs text-gray-600 mt-2">
                            Valid: Forever
                        </p>
                        <p className="font-typewriter text-center text-xs text-gray-600">
                            Redeemable: Anytime you need it
                        </p>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

export default function Day4TeddyDay() {
    return (
        <div className="space-y-12">
            <SoundBox
                audioSrc="/assets/audio/RTC Bonus - Arpit Bala.mp3"
                title="RTC Bonus"
                description="Arpit Bala"
            />

            {/* Teddy Day Message */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 max-w-2xl mx-auto bg-gradient-to-br from-pink-50 to-orange-100 border-2 border-pink-300"
            >
                <div className="text-center mb-4">
                    <span className="text-6xl">🧸</span>
                </div>
                <div className="font-handwritten text-lg text-slate-800 leading-relaxed space-y-3">
                    <p>Happy teddyyy day baby gurll, yeas Ik, it sounds extremelyyyy cheesyy but who cares? I'll even write a song for, I hope to get you a teddy when we meet Ohk?</p>
                    <p>Byee, I love youu 🧸🍁♥️</p>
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
                            src="/assets/images/595BC941-EFF4-4C60-9419-DB0A940BC4D3.JPG"
                            alt="Comfort"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Cozy Moments</p>
                </div>
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/5B889CA5-B656-4630-B3B7-1906E1722391.JPG"
                            alt="Together"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Warm Hearts</p>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 text-center max-w-2xl mx-auto"
                style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(139,165,139,0.1) 10px, rgba(139,165,139,0.1) 20px)',
                }}
            >
                <p className="font-typewriter text-gray-700 leading-relaxed">
                    Like the warmth of a favorite sweater, some comforts are meant to be kept close—
                    stitched together, one memory at a time.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <StitchHeartGame />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <ComfortKitPacker />
            </motion.div>
        </div>
    );
}

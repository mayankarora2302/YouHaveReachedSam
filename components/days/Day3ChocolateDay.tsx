'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DndContext, DragEndEvent, useDraggable, useDroppable } from '@dnd-kit/core';
import Image from 'next/image';
import SoundBox from '@/components/SoundBox';

// Draggable Ingredient Component
function DraggableIngredient({ id, name, emoji }: { id: string; name: string; emoji: string }) {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id,
    });

    const style = transform
        ? {
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
            opacity: isDragging ? 0.5 : 1,
        }
        : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="bg-white px-4 py-3 rounded-lg shadow-lg border-2 border-slate-300 cursor-grab active:cursor-grabbing
        hover:border-blush-400 transition-colors text-center"
        >
            <div className="text-3xl mb-1">{emoji}</div>
            <div className="font-typewriter text-sm text-slate-700">{name}</div>
        </div>
    );
}

// Droppable Cup Component
function DroppableCup({ children }: { children: React.ReactNode }) {
    const { setNodeRef } = useDroppable({
        id: 'cup',
    });

    return (
        <div
            ref={setNodeRef}
            className="relative w-64 h-80 mx-auto mb-8"
        >
            {/* Coffee Cup SVG */}
            <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 200 250" className="w-full h-full">
                    {/* Cup body */}
                    <path
                        d="M 40 50 L 60 200 Q 100 220, 140 200 L 160 50 Z"
                        fill="#FFF9ED"
                        stroke="#8B4513"
                        strokeWidth="3"
                    />
                    {/* Handle */}
                    <path
                        d="M 160 90 Q 190 90, 190 120 Q 190 150, 160 150"
                        fill="none"
                        stroke="#8B4513"
                        strokeWidth="3"
                    />
                </svg>
            </div>

            {/* Dropped ingredients */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-12 space-y-2">
                {children}
            </div>
        </div>
    );
}

// Perfect Blend Game
function PerfectBlendGame() {
    const [cupIngredients, setCupIngredients] = useState<string[]>([]);
    const [timeLeft, setTimeLeft] = useState(60);
    const [gameStarted, setGameStarted] = useState(false);
    const [gameWon, setGameWon] = useState(false);

    const ingredients = [
        { id: 'espresso', name: 'Espresso', emoji: '☕' },
        { id: 'milk', name: 'Milk', emoji: '🥛' },
        { id: 'boba', name: 'Boba', emoji: '🧋' },
        { id: 'syrup', name: 'Syrup', emoji: '🍯' },
    ];

    const targetOrder = ['espresso', 'milk', 'syrup'];

    useEffect(() => {
        if (gameStarted && timeLeft > 0 && !gameWon) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [timeLeft, gameStarted, gameWon]);

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && over.id === 'cup') {
            if (!cupIngredients.includes(active.id as string)) {
                const newIngredients = [...cupIngredients, active.id as string];
                setCupIngredients(newIngredients);

                // Check if won
                if (JSON.stringify(newIngredients) === JSON.stringify(targetOrder)) {
                    setGameWon(true);
                }
            }
        }
    };

    const startGame = () => {
        setGameStarted(true);
        setTimeLeft(60);
        setCupIngredients([]);
        setGameWon(false);
    };

    const resetGame = () => {
        setCupIngredients([]);
        setGameWon(false);
    };

    return (
        <div className="glass-card p-8 max-w-3xl mx-auto bg-gradient-to-br from-amber-50 to-cream-100">
            <h3 className="text-3xl font-handwritten text-amber-800 mb-2 text-center">
                The Perfect Blend
            </h3>
            <p className="text-sm font-typewriter text-slate-600 mb-6 text-center">
                Create the perfect drink: Espresso → Milk → Syrup
            </p>

            {!gameStarted ? (
                <div className="text-center">
                    <button onClick={startGame} className="vintage-btn">
                        Start Making ☕
                    </button>
                </div>
            ) : (
                <>
                    {/* Timer */}
                    <div className="text-center mb-6">
                        <div className="inline-block bg-amber-200 px-6 py-2 rounded-lg">
                            <span className="font-typewriter text-2xl text-amber-900">
                                {timeLeft}s
                            </span>
                        </div>
                    </div>

                    <DndContext onDragEnd={handleDragEnd}>
                        {/* Droppable Cup */}
                        <DroppableCup>
                            {cupIngredients.map((id, index) => {
                                const ing = ingredients.find(i => i.id === id);
                                return (
                                    <div key={index} className="text-2xl">
                                        {ing?.emoji}
                                    </div>
                                );
                            })}
                        </DroppableCup>

                        {/* Available Ingredients */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                            {ingredients.map((ing) => (
                                <DraggableIngredient key={ing.id} {...ing} />
                            ))}
                        </div>
                    </DndContext>

                    {/* Game Result */}
                    <AnimatePresence>
                        {gameWon && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-8 text-center"
                            >
                                <div className="bg-green-100 border-2 border-green-400 rounded-lg p-6">
                                    <h4 className="text-2xl font-handwritten text-green-800 mb-2">
                                        Perfect Blend! ✨
                                    </h4>
                                    <p className="font-typewriter text-sm text-green-700">
                                        Just like us, the perfect combination.
                                    </p>
                                </div>
                            </motion.div>
                        )}
                        {timeLeft === 0 && !gameWon && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="mt-8 text-center"
                            >
                                <button onClick={resetGame} className="vintage-btn">
                                    Try Again
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </>
            )}
        </div>
    );
}

// Recipe Card Generator
function RecipeCardGenerator() {
    const [treats, setTreats] = useState<string[]>(['', '', '']);
    const [showCard, setShowCard] = useState(false);

    const handleGenerate = () => {
        if (treats.filter(t => t.trim()).length >= 2) {
            setShowCard(true);
        }
    };

    return (
        <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-handwritten text-blush-600 mb-4 text-center">
                Love Potion Recipe
            </h3>

            <div className="space-y-3 mb-6">
                {treats.map((treat, i) => (
                    <input
                        key={i}
                        type="text"
                        value={treat}
                        onChange={(e) => {
                            const newTreats = [...treats];
                            newTreats[i] = e.target.value;
                            setTreats(newTreats);
                        }}
                        placeholder={`Ingredient ${i + 1}...`}
                        className="w-full px-4 py-3 rounded-lg border-2 border-amber-300 
              focus:border-amber-400 focus:outline-none font-typewriter
              bg-white/80"
                    />
                ))}
            </div>

            <button
                onClick={handleGenerate}
                className="vintage-btn w-full mb-4"
                disabled={treats.filter(t => t.trim()).length < 2}
            >
                Generate Recipe Card
            </button>

            {showCard && (
                <motion.div
                    initial={{ opacity: 0, rotateY: 90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    className="bg-cream-100 p-6 rounded-lg border-4 border-amber-400"
                    style={{
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.6)',
                    }}
                >
                    <h4 className="font-typewriter text-xs text-slate-500 mb-2">LIBRARY CARD</h4>
                    <h3 className="text-2xl font-handwritten text-amber-800 mb-4">
                        Love Potion Recipe
                    </h3>
                    <div className="space-y-2 border-t-2 border-dashed border-amber-300 pt-4">
                        {treats.filter(t => t.trim()).map((treat, i) => (
                            <div key={i} className="flex items-start">
                                <span className="font-typewriter text-amber-600 mr-2">{i + 1}.</span>
                                <span className="font-handwritten text-slate-700">{treat}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 pt-4 border-t-2 border-amber-300">
                        <p className="font-typewriter text-xs text-center text-slate-500">
                            Mix with love. Serves two hearts. ♥
                        </p>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

export default function Day3ChocolateDay() {
    return (
        <div className="space-y-12">
            <SoundBox
                audioSrc="/assets/audio/Inaam Anuv Jain 128 Kbps.mp3"
                title="Inaam"
                description="Anuv Jain"
            />

            {/* Chocolate Day Message */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 max-w-2xl mx-auto bg-gradient-to-br from-amber-50 to-orange-100 border-2 border-amber-400"
            >
                <div className="text-center mb-4">
                    <span className="text-6xl">🍫</span>
                </div>
                <div className="font-handwritten text-lg text-slate-800 leading-relaxed space-y-3">
                    <p>Happy chocolate dayy shonaa, let's just say that we can count chocolate day as I alreadyy gave you sooo manyyy chocolates, you don't even know how much I wanted to eat them up 👀</p>
                    <p>That's it for todayy, Byee, I love youu🌟🍫</p>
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
                            src="/assets/images/3692E760-92B7-48B9-9673-EBF076F75EC8.JPG"
                            alt="Cozy moments"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Café Memories</p>
                </div>
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/52AB3333-C133-4044-B42F-2529B4C9ECEC.JPG"
                            alt="Sweet treats"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Our Blend</p>
                </div>
            </motion.div>

            {/* Café Intro */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 text-center max-w-2xl mx-auto bg-gradient-to-br from-amber-50 to-orange-100"
            >
                <p className="font-typewriter text-gray-700 leading-relaxed">
                    Step into our cozy café corner, where every blend tells a story
                    and every treat is a sweet memory waiting to happen.
                </p>
            </motion.div>

            {/* Perfect Blend Game */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <PerfectBlendGame />
            </motion.div>

            {/* Recipe Card Generator */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <RecipeCardGenerator />
            </motion.div>
        </div>
    );
}

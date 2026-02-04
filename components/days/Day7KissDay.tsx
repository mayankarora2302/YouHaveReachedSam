'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import SoundBox from '@/components/SoundBox';

interface Memory {
    id: number;
    image: string;
    title: string;
    story: string;
    date: string;
    location: string;
}

// Sample memories (user would customize these)
const MEMORIES: Memory[] = [
    {
        id: 1,
        image: '/assets/images/B6A52B68-6545-43F1-AB84-35BFD9E0A105.JPG',
        title: 'First Coffee Together',
        story: 'The day we discovered we both loved the same café corner.',
        date: 'March 2024',
        location: 'Downtown Café',
    },
    {
        id: 2,
        image: '/assets/images/C58AB792-DD03-4EEA-A858-2BFC44F3997B.JPG',
        title: 'Sunset Walk',
        story: 'When time stopped and it was just us and the golden hour.',
        date: 'June 2024',
        location: 'Beach Boardwalk',
    },
    {
        id: 3,
        image: '/assets/images/C6E9B997-F4A5-4FCF-8BE4-39E91223F4DD.JPG',
        title: 'First Dance',
        story: 'Two left feet, one perfect moment.',
        date: 'September 2024',
        location: 'The Plaza',
    },
    {
        id: 4,
        image: '/assets/images/E1556F47-9BA5-48AA-93A6-99880A9B5BE0.JPG',
        title: 'Rainy Day',
        story: 'Sharing an umbrella, sharing everything.',
        date: 'November 2024',
        location: 'Park Avenue',
    },
];

// Polaroid Card Component
function PolaroidCard({ memory, onClick }: { memory: Memory; onClick: () => void }) {
    // Generate stable rotation on client-side to avoid hydration mismatch
    const [rotation] = useState(() => Math.random() * 10 - 5);

    return (
        <motion.div
            whileHover={{ scale: 1.05, rotate: 0 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className="polaroid bg-white p-4 pb-12 shadow-polaroid cursor-pointer"
            style={{ transform: `rotate(${rotation}deg)` }}
        >
            <div className="aspect-square mb-3 overflow-hidden rounded relative">
                <Image
                    src={memory.image}
                    alt={memory.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                />
            </div>
            <p className="font-handwritten text-center text-gray-700">{memory.title}</p>
        </motion.div>
    );
}

// Memory Detail Modal
function MemoryModal({ memory, onClose }: { memory: Memory | null; onClose: () => void }) {
    if (!memory) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            >
                <motion.div
                    initial={{ scale: 0.8, rotateY: 90 }}
                    animate={{ scale: 1, rotateY: 0 }}
                    exit={{ scale: 0.8, rotateY: -90 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl"
                >
                    {/* Image */}
                    <div className="aspect-video relative overflow-hidden">
                        <Image
                            src={memory.image}
                            alt={memory.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        <h3 className="text-3xl font-handwritten text-pink-600 mb-4">
                            {memory.title}
                        </h3>
                        <p className="font-typewriter text-gray-700 mb-4 leading-relaxed">
                            {memory.story}
                        </p>
                        <div className="flex justify-between text-sm font-typewriter text-slate-500">
                            <span>📅 {memory.date}</span>
                            <span>📍 {memory.location}</span>
                        </div>
                    </div>

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full 
              flex items-center justify-center hover:bg-blush-100 transition-colors"
                    >
                        ✕
                    </button>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

// Memories Gallery
function MemoriesGallery() {
    const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

    return (
        <div className="glass-card p-8">
            <h3 className="text-3xl font-handwritten text-blush-600 mb-6 text-center">
                Our Memories
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
                {MEMORIES.map((memory) => (
                    <PolaroidCard
                        key={memory.id}
                        memory={memory}
                        onClick={() => setSelectedMemory(memory)}
                    />
                ))}
            </div>

            {selectedMemory && (
                <MemoryModal
                    memory={selectedMemory}
                    onClose={() => setSelectedMemory(null)}
                />
            )}
        </div>
    );
}

// SMS Timeline
function SMSTimeline() {
    const messages = [
        { text: 'Remember when we got lost trying to find that restaurant?', time: '2:34 PM', isMe: true },
        { text: 'And we ended up at that amazing hole-in-the-wall place instead? 😊', time: '2:35 PM', isMe: false },
        { text: 'Best wrong turn ever', time: '2:36 PM', isMe: true },
        { text: 'Every moment with you is the right turn ♥', time: '2:37 PM', isMe: false },
    ];

    return (
        <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-handwritten text-blush-600 mb-6 text-center">
                Remember When...
            </h3>

            <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar bg-slate-50 p-4 rounded-lg">
                {messages.map((msg, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: msg.isMe ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.2 }}
                        className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`max-w-xs ${msg.isMe ? 'bg-blush-400 text-white' : 'bg-white'} rounded-2xl px-4 py-2 shadow`}>
                            <p className="font-typewriter text-sm">{msg.text}</p>
                            <p className={`text-xs mt-1 ${msg.isMe ? 'text-blush-100' : 'text-slate-500'}`}>
                                {msg.time}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default function Day7KissDay() {
    return (
        <div className="space-y-12">
            <SoundBox
                audioSrc="/assets/audio/Dooron Dooron Unplugged Paresh Pahuja 128 Kbps.mp3"
                title="Dooron Dooron"
                description="Unplugged"
            />

            {/* Kiss Day Message */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 max-w-2xl mx-auto bg-gradient-to-br from-pink-100 to-red-100 border-2 border-pink-400"
            >
                <div className="text-center mb-4">
                    <span className="text-6xl">💋</span>
                </div>
                <div className="font-handwritten text-lg text-slate-800 leading-relaxed space-y-3">
                    <p>Happy Kiss Dayy!!</p>
                    <p>Well, google says that today is the day we kiss and commit todayy, basically, the day when shit gets real, and with us? Shit got real aeons agoo so it's basically a free kiss pass!!, I wonder if mukhu would allow that? But whatever, js feel the kisses I'm throwing out rn😘</p>
                    <p>Byee byeeee I love youu</p>
                </div>
            </motion.div>

            {/* Intro */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 text-center max-w-2xl mx-auto"
            >
                <p className="font-typewriter text-gray-700 leading-relaxed">
                    Like Polaroids scattered on a table, each memory is a snapshot of forever.
                    Flip through them, and remember why we're here.
                </p>
            </motion.div>

            {/* Memories Gallery */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <MemoriesGallery />
            </motion.div>

            {/* SMS Timeline */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <SMSTimeline />
            </motion.div>
        </div>
    );
}

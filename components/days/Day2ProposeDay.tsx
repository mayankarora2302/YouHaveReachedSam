'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import SoundBox from '@/components/SoundBox';

// Canvas Drawing Game Component
function CanvasDrawing() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState('#343A40');

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        // Fill with yearbook paper texture
        ctx.fillStyle = '#FFFEF9';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add notebook lines
        ctx.strokeStyle = '#E9ECEF';
        ctx.lineWidth = 1;
        for (let y = 0; y < canvas.height; y += 30) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    }, []);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        setIsDrawing(true);
        const canvas = canvasRef.current;
        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();
        const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
        const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.beginPath();
            ctx.moveTo(x, y);
        }
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const rect = canvas.getBoundingClientRect();
        const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
        const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.lineTo(x, y);
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.stroke();
        }
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = '#FFFEF9';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Re-add lines
        ctx.strokeStyle = '#E9ECEF';
        ctx.lineWidth = 1;
        for (let y = 0; y < canvas.height; y += 30) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    };

    return (
        <div className="glass-card p-6">
            <h3 className="text-2xl font-handwritten text-blush-600 mb-4 text-center">
                Decode the Doodle
            </h3>
            <p className="text-sm font-typewriter text-slate-600 mb-4 text-center">
                Draw your favorite memory together
            </p>

            <div className="mb-4 flex justify-center space-x-2">
                {['#343A40', '#FF8BA8', '#6EC7FF', '#B76EFF', '#8BA58B'].map((c) => (
                    <button
                        key={c}
                        onClick={() => setColor(c)}
                        className={`w-8 h-8 rounded-full border-2 ${color === c ? 'border-slate-800 scale-110' : 'border-slate-300'} transition-all`}
                        style={{ backgroundColor: c }}
                    />
                ))}
            </div>

            <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full h-96 border-4 border-slate-300 rounded-lg cursor-crosshair bg-cream-50"
                style={{
                    background: 'repeating-linear-gradient(0deg, #FFFEF9, #FFFEF9 29px, #E9ECEF 29px, #E9ECEF 30px)',
                }}
            />

            <button
                onClick={clearCanvas}
                className="mt-4 px-6 py-2 bg-slate-300 hover:bg-slate-400 text-slate-800 font-typewriter rounded-lg transition-colors"
            >
                Clear
            </button>
        </div>
    );
}

// Future Note Component
function FutureNote() {
    const [note, setNote] = useState('');

    return (
        <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-handwritten text-blush-600 mb-4 text-center">
                A Proposal for the Future
            </h3>
            <p className="text-sm font-typewriter text-slate-600 mb-6 text-center">
                What adventure shall we embark on next?
            </p>

            <div className="relative">
                <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Trip to Japan in 2027..."
                    className="w-full h-40 px-4 py-3 font-handwritten text-lg text-slate-800 
            bg-cream-50 border-2 border-blush-300 rounded-lg
            focus:border-blush-400 focus:outline-none resize-none"
                    style={{
                        background: 'repeating-linear-gradient(0deg, #FFFEF9, #FFFEF9 29px, #FFE6B8 29px, #FFE6B8 30px)',
                    }}
                />

                {note && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-4 p-4 bg-blush-50 border-l-4 border-blush-400 rounded"
                    >
                        <p className="font-typewriter text-sm text-slate-700">
                            💌 "I promise to make this happen with you."
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

export default function Day2ProposeDay() {
    return (
        <div className="space-y-12">
            {/* Sound Box */}
            <SoundBox
                audioSrc="/assets/audio/Dooron Dooron Unplugged Paresh Pahuja 128 Kbps.mp3"
                title="Dooron Dooron"
                description="Unplugged"
            />

            {/* Propose Day Message */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 max-w-2xl mx-auto bg-gradient-to-br from-blush-50 to-pink-100 border-2 border-blush-300"
            >
                <div className="text-center mb-4">
                    <span className="text-6xl">💝</span>
                </div>
                <div className="font-handwritten text-lg text-slate-800 leading-relaxed space-y-3">
                    <p>Heyy baby gurll, Will you be my valentine? Because I'd love to share all of my days with youuu foreverrr and if your answer is no, by chance, remember that I know where you love ok?</p>
                    <p>That's it, Byeee I love youu🎁💝</p>
                </div>
            </motion.div>

            {/* Photo Display */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
            >
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/201DB0AB-036C-4EFF-A265-5C18B8666769.JPG"
                            alt="Our promise"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">A Future Together</p>
                </div>
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/248FA8B5-8D0E-4251-B360-CDDFFA80A38B.JPG"
                            alt="Sweet moments"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Our Dreams</p>
                </div>
            </motion.div>

            {/* Yearbook Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 text-center max-w-2xl mx-auto"
                style={{
                    backgroundImage: 'radial-gradient(circle, #343A40 1px, transparent 1px)',
                    backgroundSize: '4px 4px',
                    backgroundColor: '#FFFEF9',
                }}
            >
                <p className="font-typewriter text-gray-700 leading-relaxed">
                    Like a yearbook page filled with doodles and dreams,
                    <br />
                    let's sketch the moments we want to live together.
                </p>
            </motion.div>

            {/* Canvas Drawing Game */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <CanvasDrawing />
            </motion.div>

            {/* Future Note */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <FutureNote />
            </motion.div>
        </div>
    );
}

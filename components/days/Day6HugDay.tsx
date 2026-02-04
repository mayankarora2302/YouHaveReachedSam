'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import SoundBox from '@/components/SoundBox';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';

// Radio Tuner with Static
function RadioTuner() {
    const [frequency, setFrequency] = useState(50);
    const [targetFrequency] = useState(75); // The "correct" frequency
    const [isPlaying, setIsPlaying] = useState(false);
    const [found, setFound] = useState(false);

    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Draw static noise on canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const drawStatic = () => {
            const imageData = ctx.createImageData(canvas.width, canvas.height);
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
                const value = Math.random() * 255;
                data[i] = value; // Red
                data[i + 1] = value; // Green
                data[i + 2] = value; // Blue
                data[i + 3] = 255; // Alpha
            }

            ctx.putImageData(imageData, 0, 0);
        };

        const interval = setInterval(drawStatic, 50);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // Check if found the right frequency
        if (Math.abs(frequency - targetFrequency) < 3) {
            setFound(true);
        } else {
            setFound(false);
        }
    }, [frequency, targetFrequency]);

    const handleFrequencyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newFreq = parseInt(e.target.value);
        setFrequency(newFreq);

        if (!isPlaying) {
            setIsPlaying(true);
        }
    };

    // Calculate static opacity based on distance from target
    const distance = Math.abs(frequency - targetFrequency);
    const staticOpacity = Math.min(distance / 50, 1);

    return (
        <div className="glass-card p-8 max-w-3xl mx-auto bg-slate-900 text-white">
            <h3 className="text-3xl font-handwritten text-neon-pink mb-2 text-center">
                Tune the Radio
            </h3>
            <p className="text-sm font-typewriter text-cream-200 mb-6 text-center">
                Find the frequency where our hearts align
            </p>

            {/* Static Display */}
            <div className="relative mb-6 rounded-lg overflow-hidden">
                <canvas
                    ref={canvasRef}
                    width={600}
                    height={300}
                    className="w-full h-64 bg-slate-950"
                    style={{ opacity: staticOpacity }}
                />

                {found && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 flex items-center justify-center bg-blush-900/80"
                    >
                        <div className="text-center">
                            <motion.h4
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                className="text-4xl font-handwritten text-cream-100 mb-2"
                            >
                                Signal Clear! 📻
                            </motion.h4>
                            <p className="font-typewriter text-cream-200">
                                "I can hear you now... I've always been listening."
                            </p>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Frequency Dial */}
            <div className="mb-4">
                <div className="flex justify-between text-sm font-typewriter text-cream-300 mb-2">
                    <span>0 MHz</span>
                    <span className="text-neon-pink">{frequency} MHz</span>
                    <span>100 MHz</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={frequency}
                    onChange={handleFrequencyChange}
                    className="w-full h-3 bg-slate-700 rounded-lg appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 
            [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full 
            [&::-webkit-slider-thumb]:bg-neon-pink [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:shadow-neon-pink"
                />
            </div>

            <div className="text-center text-xs font-typewriter text-cream-300/60">
                Turn the dial to reduce static and find the signal...
            </div>
        </div>
    );
}

// Haptic Heartbeat Feature  
function HapticHeartbeat() {
    const [pattern, setPattern] = useState<number[]>([]);
    const [isRecording, setIsRecording] = useState(false);
    const [saved, setSaved] = useState(false);

    const recordTap = () => {
        if (!isRecording) return;

        const timestamp = Date.now();
        setPattern(prev => [...prev, timestamp]);

        // Vibrate on tap (if supported)
        if ('vibrate' in navigator) {
            navigator.vibrate(50);
        }
    };

    const startRecording = () => {
        setIsRecording(true);
        setPattern([]);
        setSaved(false);
    };

    const stopRecording = () => {
        setIsRecording(false);
        if (pattern.length > 0) {
            setSaved(true);
        }
    };

    const playPattern = () => {
        if (pattern.length === 0 || !('vibrate' in navigator)) return;

        // Convert timestamps to intervals
        const intervals: number[] = [];
        for (let i = 1; i < pattern.length; i++) {
            intervals.push(pattern[i] - pattern[i - 1]);
        }

        // Create vibration pattern (vibrate, pause, vibrate, pause...)
        const vibrationPattern: number[] = [];
        intervals.forEach(interval => {
            vibrationPattern.push(50); // Vibrate for 50ms
            vibrationPattern.push(interval); // Pause for the interval
        });

        navigator.vibrate(vibrationPattern);
    };

    return (
        <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-handwritten text-blush-600 mb-4 text-center">
                Haptic Heartbeat
            </h3>
            <p className="text-sm font-typewriter text-slate-600 mb-6 text-center">
                Tap out a rhythm that represents our heartbeat
            </p>

            {!isRecording && pattern.length === 0 && (
                <button onClick={startRecording} className="vintage-btn w-full">
                    Start Recording 💓
                </button>
            )}

            {isRecording && (
                <div className="space-y-4">
                    <div
                        onClick={recordTap}
                        className="w-full h-64 bg-gradient-to-br from-blush-100 to-blush-200 
              rounded-lg flex items-center justify-center cursor-pointer
              active:scale-95 transition-transform border-4 border-blush-400"
                    >
                        <p className="text-4xl font-handwritten text-blush-600">
                            Tap Here
                        </p>
                    </div>
                    <p className="text-center font-typewriter text-sm text-slate-600">
                        Taps recorded: {pattern.length}
                    </p>
                    <button onClick={stopRecording} className="vintage-btn w-full">
                        Stop Recording
                    </button>
                </div>
            )}

            {saved && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="text-center mb-4 bg-green-100 border-2 border-green-400 rounded-lg p-4">
                        <p className="font-typewriter text-green-800">
                            ✓ Heartbeat pattern saved with {pattern.length} beats
                        </p>
                    </div>
                    <button onClick={playPattern} className="vintage-btn w-full mb-2">
                        Play Heartbeat
                    </button>
                    <button
                        onClick={() => { setPattern([]); setSaved(false); }}
                        className="w-full px-6 py-3 bg-slate-300 hover:bg-slate-400 text-slate-800 
              font-typewriter rounded-lg transition-colors"
                    >
                        Record New Pattern
                    </button>
                </motion.div>
            )}
        </div>
    );
}

export default function Day6HugDay() {
    return (
        <div className="space-y-12">
            <SoundBox
                audioSrc="/assets/audio/DS_Drake_-_Passion_Fruit_TEEMID_Liz_Loughrey_Cover_(mp3.pm).mp3"
                title="Passion Fruit"
                description="Drake Cover"
            />

            {/* Hug Day Message */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-8 max-w-2xl mx-auto bg-gradient-to-br from-orange-50 to-pink-100 border-2 border-orange-300"
            >
                <div className="text-center mb-4">
                    <span className="text-6xl">🫂</span>
                </div>
                <div className="font-handwritten text-lg text-slate-800 leading-relaxed space-y-3">
                    <p>Heyy, Happy hug day? Sounds weird and tbh a little creepy but Happy hug dayy and I wish I could actually you hug you but since you don't care enough to teleport here, I'll have to do with online😓 Happy hug dayy🫂💝 I love youu</p>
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
                            src="/assets/images/786E07B9-0AD6-4D0D-916A-DE54122A3BE2.JPG"
                            alt="Connection"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Clear Signal</p>
                </div>
                <div className="polaroid">
                    <div className="relative aspect-square overflow-hidden rounded">
                        <Image
                            src="/assets/images/A1218E8D-C5C2-4C7C-A72A-45B2E3D17834.JPG"
                            alt="Together"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <p className="font-handwritten text-center mt-3 text-gray-700">Found You</p>
                </div>
            </motion.div>

            {/* Intro */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 text-center max-w-2xl mx-auto bg-gradient-to-br from-gray-800 to-gray-900 text-white"
            >
                <p className="font-typewriter text-orange-100 leading-relaxed">
                    Through all the static and noise, I'll always find my way back to you.
                    Our connection transcends distance.
                </p>
            </motion.div>

            {/* Radio Tuner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <RadioTuner />
            </motion.div>

            {/* Haptic Heartbeat */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <HapticHeartbeat />
            </motion.div>
        </div>
    );
}

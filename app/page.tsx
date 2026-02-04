'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCurrentDay, getUnlockedDays, VALENTINE_DAYS } from '@/utils/dateManager';
import CherryBlossomRain from '@/components/CherryBlossomRain';
import SoundBox from '@/components/SoundBox';

export default function HomePage() {
  const [currentDay, setCurrentDay] = useState<ReturnType<typeof getCurrentDay>>(null);
  const [unlockedDays, setUnlockedDays] = useState<ReturnType<typeof getUnlockedDays>>([]);

  useEffect(() => {
    setCurrentDay(getCurrentDay());
    setUnlockedDays(getUnlockedDays());
  }, []);

  return (
    <>
      <CherryBlossomRain />
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-7xl font-handwritten text-sakura-600 mb-4">
            The Connection
          </h1>
          <p className="text-xl font-typewriter text-slate-600 max-w-2xl mx-auto leading-relaxed">
            "A journey through love, longing, and eternal connection."
            <br />
            <span className="text-sm mt-2 block italic text-slate-500">
              Inspired by You've Reached Sam
            </span>
          </p>
        </motion.div>

        {/* Sound Box */}
        <SoundBox
          audioSrc="/assets/audio/RTC Bonus - Arpit Bala.mp3"
          title="RTC Bonus"
          description="Arpit Bala"
        />

        {/* Current Day Highlight */}
        {currentDay && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-12 glass-card p-8 text-center backdrop-blur-lg bg-white/40 border-2 border-sakura-200"
          >
            <p className="text-sm font-typewriter text-slate-600 mb-2">Now Available</p>
            <h2 className="text-3xl font-handwritten text-sakura-600 mb-1">
              {currentDay.theme}
            </h2>
            <p className="text-lg text-slate-700 mb-4">{currentDay.title}</p>
            <Link
              href={`/day/${currentDay.dayNumber}`}
              className="vintage-btn inline-block"
            >
              Begin Journey →
            </Link>
          </motion.div>
        )}

        {/* Days Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {VALENTINE_DAYS.map((day, index) => {
            const isUnlocked = unlockedDays.some(d => d.dayNumber === day.dayNumber);
            const isCurrent = currentDay?.dayNumber === day.dayNumber;

            return (
              <motion.div
                key={day.dayNumber}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`
                  relative p-6 rounded-xl border-2 transition-all backdrop-blur-sm
                  ${isUnlocked
                    ? 'bg-white/50 border-sakura-300 hover:border-sakura-400 hover:shadow-lg cursor-pointer'
                    : 'bg-slate-100/50 border-slate-300 opacity-60'
                  }
                  ${isCurrent ? 'ring-4 ring-sakura-400/50' : ''}
                `}
              >
                {isUnlocked ? (
                  <Link href={`/day/${day.dayNumber}`} className="block">
                    <div className="text-center">
                      <div className="text-4xl mb-2">
                        {['🌸', '💌', '🍫', '🧸', '📼', '🎧', '💋', '📞'][day.dayNumber - 1]}
                      </div>
                      <h3 className="font-typewriter text-sm text-sakura-600 mb-1">
                        {day.date}
                      </h3>
                      <p className="font-handwritten text-lg text-slate-800 mb-1">
                        {day.theme}
                      </p>
                      <p className="text-xs text-slate-600">{day.title}</p>
                    </div>
                  </Link>
                ) : (
                  <div className="text-center">
                    <div className="text-4xl mb-2 grayscale">
                      {['🌸', '💌', '🍫', '🧸', '📼', '🎧', '💋', '📞'][day.dayNumber - 1]}
                    </div>
                    <h3 className="font-typewriter text-sm text-slate-500 mb-1">
                      {day.date}
                    </h3>
                    <p className="font-handwritten text-lg text-slate-600 mb-1">
                      {day.theme}
                    </p>
                    <p className="text-xs text-slate-500">🔒 Locked</p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Introduction Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="glass-card p-8 backdrop-blur-lg bg-white/40 border-2 border-sakura-200">
            <p className="font-typewriter text-slate-700 leading-relaxed mb-4 whitespace-pre-line">
              Shall I compare thee to a summer's day?{'\n'}
              Thou art more lovely and more temperate:{'\n'}
              Rough winds do shake the darling buds of May,{'\n'}
              And summer's lease hath all too short a date;{'\n'}
              Sometime too hot the eye of heaven shines,{'\n'}
              And often is his gold complexion dimm'd;{'\n'}
              And every fair from fair sometime declines,{'\n'}
              By chance or nature's changing course untrimm'd;{'\n'}
              But thy eternal summer shall not fade,{'\n'}
              Nor lose possession of that fair thou ow'st;{'\n'}
              Nor shall death brag thou wander'st in his shade,{'\n'}
              When in eternal lines to time thou grow'st:{'\n'}
              {'   '}So long as men can breathe or eyes can see,{'\n'}
              {'   '}So long lives this, and this gives life to thee.
            </p>
            <p className="font-typewriter text-slate-600 text-sm italic text-right">
              — Shakespeare
            </p>
            <p className="font-handwritten text-sakura-600 text-lg italic">
              "Some connections transcend distance, time, and even silence."
            </p>
          </div>
        </motion.div>

        {/* Background Decorative Elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          {[...Array(15)].map((_, i) => {
            // Generate stable positions on client-side to avoid hydration mismatch
            const [positions] = useState(() => ({
              left: Math.random() * 100,
              top: Math.random() * 100,
              duration: 4 + Math.random() * 2,
              delay: Math.random() * 2,
            }));

            return (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-sakura-300/20 rounded-full"
                style={{
                  left: `${positions.left}%`,
                  top: `${positions.top}%`,
                }}
                animate={{
                  y: [-10, 10, -10],
                  x: [-5, 5, -5],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: positions.duration,
                  repeat: Infinity,
                  delay: positions.delay,
                }}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

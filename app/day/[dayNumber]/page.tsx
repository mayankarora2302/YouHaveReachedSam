'use client';

import { use, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { isDayUnlocked, getDayInfo } from '@/utils/dateManager';
import { completeDay } from '@/utils/progress';

// Import day components
import Day1RoseDay from '@/components/days/Day1RoseDay';
import Day2ProposeDay from '@/components/days/Day2ProposeDay';
import Day3ChocolateDay from '@/components/days/Day3ChocolateDay';
import Day4TeddyDay from '@/components/days/Day4TeddyDay';
import Day5PromiseDay from '@/components/days/Day5PromiseDay';
import Day6HugDay from '@/components/days/Day6HugDay';
import Day7KissDay from '@/components/days/Day7KissDay';
import Day8ValentineDay from '@/components/days/Day8ValentineDay';

const DAY_COMPONENTS = {
    1: Day1RoseDay,
    2: Day2ProposeDay,
    3: Day3ChocolateDay,
    4: Day4TeddyDay,
    5: Day5PromiseDay,
    6: Day6HugDay,
    7: Day7KissDay,
    8: Day8ValentineDay,
};

export default function DayPage({
    params,
}: {
    params: Promise<{ dayNumber: string }>;
}) {
    const resolvedParams = use(params);
    const router = useRouter();
    const dayNumber = parseInt(resolvedParams.dayNumber);
    const dayInfo = getDayInfo(dayNumber);

    useEffect(() => {
        // Check if day is unlocked
        if (!isDayUnlocked(dayNumber)) {
            router.push('/');
            return;
        }

        // Mark day as visited
        completeDay(dayNumber);
    }, [dayNumber, router]);

    if (!dayInfo || !isDayUnlocked(dayNumber)) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                >
                    <h1 className="text-4xl font-typewriter text-slate-600 mb-4">
                        Signal Lost...
                    </h1>
                    <p className="text-slate-500">Redirecting...</p>
                </motion.div>
            </div>
        );
    }

    const DayComponent = DAY_COMPONENTS[dayNumber as keyof typeof DAY_COMPONENTS];

    if (!DayComponent) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-slate-600 font-typewriter">Day {dayNumber} coming soon...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4">
            {/* Day Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <p className="text-sm font-typewriter text-slate-500 mb-1">{dayInfo.date}</p>
                <h1 className="text-5xl font-handwritten text-blush-600 mb-2">
                    {dayInfo.theme}
                </h1>
                <p className="text-xl text-slate-700 italic">{dayInfo.title}</p>
            </motion.div>

            {/* Day Component */}
            <DayComponent />
        </div>
    );
}

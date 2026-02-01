'use client';

import { useEffect, useState } from 'react';
import { getProgress, saveProgress, type UserProgress } from '@/utils/progress';

export function useProgress() {
    const [progress, setProgress] = useState<UserProgress>({
        completedDays: [],
        signalStrength: 0,
        lastVisitedDay: 1,
        achievements: [],
    });

    useEffect(() => {
        setProgress(getProgress());
    }, []);

    const updateProgress = (newProgress: Partial<UserProgress>) => {
        const updated = { ...progress, ...newProgress };
        setProgress(updated);
        saveProgress(updated);
    };

    return {
        progress,
        updateProgress,
    };
}

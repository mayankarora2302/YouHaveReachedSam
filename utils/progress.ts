// Progress tracking for user's journey through The Connection

export interface UserProgress {
    completedDays: number[];
    signalStrength: number; // 0-5 bars
    lastVisitedDay: number;
    achievements: string[];
}

const STORAGE_KEY = 'the-connection-progress';

/**
 * Get user's current progress from localStorage
 */
export function getProgress(): UserProgress {
    if (typeof window === 'undefined') {
        return getDefaultProgress();
    }

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Error loading progress:', error);
    }

    return getDefaultProgress();
}

/**
 * Save user's progress to localStorage
 */
export function saveProgress(progress: UserProgress): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.error('Error saving progress:', error);
    }
}

/**
 * Mark a day as completed
 */
export function completeDay(dayNumber: number): UserProgress {
    const progress = getProgress();

    // Ensure completedDays is an array
    if (!Array.isArray(progress.completedDays)) {
        progress.completedDays = [];
    }

    // Ensure achievements is an array
    if (!Array.isArray(progress.achievements)) {
        progress.achievements = [];
    }

    if (!progress.completedDays.includes(dayNumber)) {
        progress.completedDays.push(dayNumber);
        progress.completedDays.sort((a, b) => a - b);
    }

    progress.lastVisitedDay = dayNumber;

    // Update signal strength (1 bar per day, max 5 bars)
    progress.signalStrength = Math.min(5, progress.completedDays.length);

    // Add achievements
    if (dayNumber === 8 && !progress.achievements.includes('Connected')) {
        progress.achievements.push('Connected');
    }
    if (progress.completedDays.length === 8 && !progress.achievements.includes('Full Signal')) {
        progress.achievements.push('Full Signal');
    }

    saveProgress(progress);
    return progress;
}

/**
 * Update last visited day
 */
export function updateLastVisited(dayNumber: number): void {
    const progress = getProgress();
    progress.lastVisitedDay = dayNumber;
    saveProgress(progress);
}

/**
 * Reset all progress (for testing)
 */
export function resetProgress(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
}

/**
 * Get default progress state
 */
function getDefaultProgress(): UserProgress {
    return {
        completedDays: [],
        signalStrength: 0,
        lastVisitedDay: 1,
        achievements: [],
    };
}

/**
 * Calculate signal strength percentage (0-100)
 */
export function getSignalPercentage(signalStrength: number): number {
    return (signalStrength / 5) * 100;
}

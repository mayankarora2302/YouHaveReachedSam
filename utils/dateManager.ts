// Date management and time-capsule logic for The Connection

export interface DayInfo {
    dayNumber: number;
    date: string; // Format: 'Feb 7' etc.
    theme: string;
    title: string;
    unlockDate: Date;
}

export const VALENTINE_DAYS: DayInfo[] = [
    {
        dayNumber: 1,
        date: 'Feb 7',
        theme: 'Rose Day',
        title: 'The Cherry Blossom Canvas',
        unlockDate: new Date('2026-02-07T00:00:00'),
    },
    {
        dayNumber: 2,
        date: 'Feb 8',
        theme: 'Propose Day',
        title: 'The Yearbook',
        unlockDate: new Date('2026-02-08T00:00:00'),
    },
    {
        dayNumber: 3,
        date: 'Feb 9',
        theme: 'Chocolate Day',
        title: 'The Bookstore Café',
        unlockDate: new Date('2026-02-09T00:00:00'),
    },
    {
        dayNumber: 4,
        date: 'Feb 10',
        theme: 'Teddy Day',
        title: 'The Comfort Sweater',
        unlockDate: new Date('2026-02-10T00:00:00'),
    },
    {
        dayNumber: 5,
        date: 'Feb 11',
        theme: 'Promise Day',
        title: 'The Mixtape',
        unlockDate: new Date('2026-02-11T00:00:00'),
    },
    {
        dayNumber: 6,
        date: 'Feb 12',
        theme: 'Hug Day',
        title: 'The Static',
        unlockDate: new Date('2026-02-12T00:00:00'),
    },
    {
        dayNumber: 7,
        date: 'Feb 13',
        theme: 'Kiss Day',
        title: 'The Flashback',
        unlockDate: new Date('2026-02-13T00:00:00'),
    },
    {
        dayNumber: 8,
        date: 'Feb 14',
        theme: "Valentine's Day",
        title: 'The Phone Call',
        unlockDate: new Date('2026-02-14T00:00:00'),
    },
];

// Debug mode - set to true to bypass date restrictions for development
export const DEBUG_MODE = false; // Set to false for production - episodes unlock on Valentine's Week dates

/**
 * Checks if a specific day is unlocked based on the current date
 */
export function isDayUnlocked(dayNumber: number): boolean {
    if (DEBUG_MODE) return true;

    const dayInfo = VALENTINE_DAYS.find(d => d.dayNumber === dayNumber);
    if (!dayInfo) return false;

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    // Normalize unlock date to midnight for accurate comparison
    const normalizedUnlockDate = new Date(dayInfo.unlockDate);
    normalizedUnlockDate.setHours(0, 0, 0, 0);

    return now >= normalizedUnlockDate;
}

/**
 * Gets all currently unlocked days
 */
export function getUnlockedDays(): DayInfo[] {
    if (DEBUG_MODE) return VALENTINE_DAYS;

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    return VALENTINE_DAYS.filter(day => {
        const normalizedUnlockDate = new Date(day.unlockDate);
        normalizedUnlockDate.setHours(0, 0, 0, 0);
        return now >= normalizedUnlockDate;
    });
}

/**
 * Gets the current active day (most recent unlocked day)
 * In debug mode, returns Day 1 to start the journey from the beginning
 */
export function getCurrentDay(): DayInfo | null {
    if (DEBUG_MODE) return VALENTINE_DAYS[0]; // Always start from Day 1 in debug mode

    const unlocked = getUnlockedDays();
    return unlocked.length > 0 ? unlocked[unlocked.length - 1] : null;
}

/**
 * Gets the next locked day info
 */
export function getNextLockedDay(): DayInfo | null {
    if (DEBUG_MODE) return null;

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    const locked = VALENTINE_DAYS.filter(day => {
        const normalizedUnlockDate = new Date(day.unlockDate);
        normalizedUnlockDate.setHours(0, 0, 0, 0);
        return now < normalizedUnlockDate;
    });
    return locked.length > 0 ? locked[0] : null;
}

/**
 * Formats the time remaining until a day unlocks
 */
export function getTimeUntilUnlock(dayNumber: number): string {
    const dayInfo = VALENTINE_DAYS.find(d => d.dayNumber === dayNumber);
    if (!dayInfo) return '';

    const now = new Date();
    const diff = dayInfo.unlockDate.getTime() - now.getTime();

    if (diff <= 0) return 'Available now';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) {
        return `${days} day${days !== 1 ? 's' : ''} ${hours} hour${hours !== 1 ? 's' : ''}`;
    }
    return `${hours} hour${hours !== 1 ? 's' : ''}`;
}

/**
 * Gets day info by day number
 */
export function getDayInfo(dayNumber: number): DayInfo | undefined {
    return VALENTINE_DAYS.find(d => d.dayNumber === dayNumber);
}

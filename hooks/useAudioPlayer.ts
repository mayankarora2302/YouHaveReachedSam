'use client';

import { useEffect, useState, useCallback } from 'react';

interface AudioPlayerOptions {
    volume?: number;
    loop?: boolean;
    autoplay?: boolean;
}

export function useAudioPlayer(audioSrc: string, options: AudioPlayerOptions = {}) {
    const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { volume = 0.7, loop = false, autoplay = false } = options;

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Don't create audio element if source is empty or invalid
        if (!audioSrc || audioSrc.trim() === '') {
            setError('No audio source provided');
            return;
        }

        const audioElement = new Audio();
        audioElement.volume = volume;
        audioElement.loop = loop;

        // Preload metadata to check if file exists
        audioElement.preload = 'metadata';

        audioElement.addEventListener('loadeddata', () => {
            setIsLoaded(true);
            setError(null);
        });

        audioElement.addEventListener('error', () => {
            // Silently handle error - audio file might not be added yet
            setError('Audio file not available');
            setIsLoaded(false);
            // Don't log to console to avoid spam
        });

        audioElement.addEventListener('ended', () => {
            if (!loop) {
                setIsPlaying(false);
            }
        });

        // Set src after event listeners are attached
        audioElement.src = audioSrc;

        setAudio(audioElement);

        return () => {
            audioElement.pause();
            audioElement.src = '';
            audioElement.load(); // Reset the element
        };
    }, [audioSrc, volume, loop]);

    const play = useCallback(async () => {
        if (!audio) return;

        // Don't attempt to play if there's already an error
        if (error) return;

        try {
            await audio.play();
            setIsPlaying(true);
        } catch (err) {
            // Silently handle playback errors
            setError('Playback failed');
            setIsPlaying(false);
        }
    }, [audio, error]);

    const pause = useCallback(() => {
        if (!audio) return;
        audio.pause();
        setIsPlaying(false);
    }, [audio]);

    const toggle = useCallback(() => {
        if (isPlaying) {
            pause();
        } else {
            play();
        }
    }, [isPlaying, play, pause]);

    const setVolume = useCallback((newVolume: number) => {
        if (!audio) return;
        audio.volume = Math.max(0, Math.min(1, newVolume));
    }, [audio]);

    const seek = useCallback((time: number) => {
        if (!audio) return;
        audio.currentTime = time;
    }, [audio]);

    return {
        play,
        pause,
        toggle,
        setVolume,
        seek,
        isPlaying,
        isLoaded,
        error,
        audio,
    };
}

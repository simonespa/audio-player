'use client'

import React, { createContext, useContext, useState, useRef, useEffect } from 'react'
import { Track } from '@/lib/data'

interface PlayerContextType {
    currentTrack: Track | null
    isPlaying: boolean
    queue: Track[]
    playTrack: (track: Track, newQueue?: Track[]) => void
    togglePlay: () => void
    nextTrack: () => void
    prevTrack: () => void
    audioRef: React.RefObject<HTMLAudioElement | null>
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined)

export function PlayerProvider({ children }: { children: React.ReactNode }) {
    const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [queue, setQueue] = useState<Track[]>([])
    const audioRef = useRef<HTMLAudioElement>(null)

    const playTrack = (track: Track, newQueue?: Track[]) => {
        if (newQueue) {
            setQueue(newQueue)
        }
        setCurrentTrack(track)
        setIsPlaying(true)
    }

    const togglePlay = () => {
        if (currentTrack) {
            setIsPlaying(!isPlaying)
        }
    }

    const nextTrack = () => {
        if (!currentTrack || queue.length === 0) return
        const currentIndex = queue.findIndex((t) => t.id === currentTrack.id)
        const nextIndex = (currentIndex + 1) % queue.length
        setCurrentTrack(queue[nextIndex])
        setIsPlaying(true)
    }

    const prevTrack = () => {
        if (!currentTrack || queue.length === 0) return
        const currentIndex = queue.findIndex((t) => t.id === currentTrack.id)
        const prevIndex = (currentIndex - 1 + queue.length) % queue.length
        setCurrentTrack(queue[prevIndex])
        setIsPlaying(true)
    }

    // Handle Audio Element Effects
    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch((e) => console.log('Playback error', e))
            } else {
                audioRef.current.pause()
            }
        }
    }, [isPlaying, currentTrack])

    return (
        <PlayerContext.Provider
            value={{
                currentTrack,
                isPlaying,
                queue,
                playTrack,
                togglePlay,
                nextTrack,
                prevTrack,
                audioRef,
            }}
        >
            <audio
                ref={audioRef}
                src={currentTrack?.audioUrl}
                onEnded={nextTrack}
                onPause={() => setIsPlaying(false)}
                onPlay={() => setIsPlaying(true)}
            />
            {children}
        </PlayerContext.Provider>
    )
}

export function usePlayer() {
    const context = useContext(PlayerContext)
    if (context === undefined) {
        throw new Error('usePlayer must be used within a PlayerProvider')
    }
    return context
}

'use client'

import { usePlayer } from '@/context/PlayerContext'
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { useEffect, useState } from 'react'

export function Player() {
    const { currentTrack, isPlaying, togglePlay, nextTrack, prevTrack, audioRef } = usePlayer()
    const [progress, setProgress] = useState(0)
    const [duration, setDuration] = useState(0)
    const [volume, setVolume] = useState(1)

    useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        const updateProgress = () => setProgress(audio.currentTime)
        const updateDuration = () => setDuration(audio.duration)

        audio.addEventListener('timeupdate', updateProgress)
        audio.addEventListener('loadedmetadata', updateDuration)
        return () => {
            audio.removeEventListener('timeupdate', updateProgress)
            audio.removeEventListener('loadedmetadata', updateDuration)
        }
    }, [audioRef, currentTrack]) // Re-bind when track changes

    const formatTime = (time: number) => {
        if (isNaN(time)) return '0:00'
        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)
        return `${minutes}:${seconds.toString().padStart(2, '0')}`
    }

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value)
        if (audioRef.current) {
            audioRef.current.currentTime = time
            setProgress(time)
        }
    }

    const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
        const vol = parseFloat(e.target.value)
        setVolume(vol)
        if (audioRef.current) {
            audioRef.current.volume = vol
        }
    }

    if (!currentTrack) {
        return null
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-black/90 border-t border-white/10 p-4 backdrop-blur-lg">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4">
                {/* Track Info */}
                <div className="w-full md:w-1/4 flex items-center space-x-3">
                    <img src={currentTrack.albumArtUrl} alt="" className="w-12 h-12 rounded bg-gray-800" />
                    <div className="min-w-0">
                        <h4 className="font-medium text-white truncate">{currentTrack.title}</h4>
                        <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex-1 flex flex-col items-center w-full">
                    <div className="flex items-center space-x-6 mb-2">
                        <button onClick={prevTrack} className="text-gray-400 hover:text-white transition">
                            <SkipBack className="w-5 h-5" />
                        </button>
                        <button
                            onClick={togglePlay}
                            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition"
                        >
                            {isPlaying ? <Pause className="w-5 h-5 ml-0.5" /> : <Play className="w-5 h-5 ml-1" />}
                        </button>
                        <button onClick={nextTrack} className="text-gray-400 hover:text-white transition">
                            <SkipForward className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="w-full flex items-center space-x-3 text-xs text-gray-400">
                        <span>{formatTime(progress)}</span>
                        <input
                            type="range"
                            min="0"
                            max={duration || 100}
                            value={progress}
                            onChange={handleSeek}
                            className="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
                        />
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>

                {/* Volume */}
                <div className="w-full md:w-1/4 flex items-center justify-end space-x-2">
                    <Volume2 className="w-4 h-4 text-gray-400" />
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={handleVolume}
                        className="w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
                    />
                </div>
            </div>
        </div>
    )
}

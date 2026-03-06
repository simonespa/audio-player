'use client'

import { Track } from '@/lib/data'
import { usePlayer } from '@/context/PlayerContext'
import { Play, Pause } from 'lucide-react'
import Image from 'next/image'

interface TrackItemProps {
    track: Track
    allTracks: Track[]
}

export function TrackItem({ track, allTracks }: TrackItemProps) {
    const { currentTrack, isPlaying, playTrack, togglePlay } = usePlayer()

    const isCurrent = currentTrack?.id === track.id

    const handleClick = () => {
        if (isCurrent) {
            togglePlay()
        } else {
            playTrack(track, allTracks)
        }
    }

    return (
        <div
            onClick={handleClick}
            className={`group flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-all hover:bg-white/10 ${isCurrent ? 'bg-white/10' : ''
                }`}
        >
            <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                    src={track.albumArtUrl}
                    alt={track.title}
                    fill
                    className="rounded-md object-cover"
                />
                <div className={`absolute inset-0 flex items-center justify-center bg-black/40 ${isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity rounded-md`}>
                    {isCurrent && isPlaying ? (
                        <Pause className="w-5 h-5 text-white" />
                    ) : (
                        <Play className="w-5 h-5 text-white" />
                    )}
                </div>
            </div>
            <div className="flex-grow min-w-0">
                <h3 className={`font-medium truncate ${isCurrent ? 'text-primary' : 'text-white'}`}>
                    {track.title}
                </h3>
                <p className="text-sm text-gray-400 truncate">{track.artist}</p>
            </div>
        </div>
    )
}

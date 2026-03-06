'use client'

import { Track } from '@/lib/data'
import { TrackItem } from './TrackItem'

export function PlaylistClient({ tracks }: { tracks: Track[] }) {
    if (tracks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <p>No tracks available.</p>
            </div>
        )
    }

    return (
        <div className="space-y-2">
            {tracks.map((track) => (
                <TrackItem key={track.id} track={track} allTracks={tracks} />
            ))}
        </div>
    )
}

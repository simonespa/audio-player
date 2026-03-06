export type Track = {
    id: string
    title: string
    artist: string
    albumArtUrl: string
    audioUrl: string
}

export const MOCK_TRACKS: Track[] = [
    {
        id: '1',
        title: 'SoundHelix Song 1',
        artist: 'SoundHelix',
        albumArtUrl: 'https://placehold.co/400x400/2563eb/ffffff?text=Song+1',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    },
    {
        id: '2',
        title: 'SoundHelix Song 2',
        artist: 'SoundHelix',
        albumArtUrl: 'https://placehold.co/400x400/16a34a/ffffff?text=Song+2',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    },
    {
        id: '3',
        title: 'SoundHelix Song 3',
        artist: 'SoundHelix',
        albumArtUrl: 'https://placehold.co/400x400/dc2626/ffffff?text=Song+3',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    },
]

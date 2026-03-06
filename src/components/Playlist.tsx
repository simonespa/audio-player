import { getTracks } from '@/app/actions'
import { PlaylistClient } from './PlaylistClient'

export async function Playlist() {
    const tracks = await getTracks()
    return <PlaylistClient tracks={tracks} />
}

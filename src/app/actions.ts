'use server'

import { MOCK_TRACKS, Track } from '@/lib/data'

export async function getTracks(): Promise<Track[]> {
    // Simulate network delay for Suspense demonstration
    await new Promise((resolve) => setTimeout(resolve, 2000))
    return MOCK_TRACKS
}

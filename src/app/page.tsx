import { Suspense } from 'react'
import { Playlist } from '@/components/Playlist'
import { Player } from '@/components/Player'
import { SkeletonLoader } from '@/components/SkeletonLoader'
import { PlayerProvider } from '@/context/PlayerContext'

export default function Home() {
  return (
    <div className="min-h-screen pb-24">
      <PlayerProvider>
        <main className="max-w-4xl mx-auto p-6 space-y-8">
          <header className="py-8">
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              My Library
            </h1>
            <p className="text-gray-400 mt-2">All tracks</p>
          </header>

          <section>
            <Suspense fallback={<SkeletonLoader />}>
              <Playlist />
            </Suspense>
          </section>
        </main>
        <Player />
      </PlayerProvider>
    </div>
  )
}

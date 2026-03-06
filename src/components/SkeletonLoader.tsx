export function SkeletonLoader() {
    return (
        <div className="space-y-4 animate-pulse">
            {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center space-x-4 p-4 rounded-xl bg-white/5">
                    <div className="w-12 h-12 bg-white/10 rounded-md" />
                    <div className="flex-grow space-y-2">
                        <div className="h-4 bg-white/10 rounded w-1/3" />
                        <div className="h-3 bg-white/10 rounded w-1/4" />
                    </div>
                </div>
            ))}
        </div>
    )
}

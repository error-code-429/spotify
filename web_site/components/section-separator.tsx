export function SectionSeparator() {
  return (
    <div className="relative py-8">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-spotify-green/20" />
      </div>
      <div className="relative flex justify-center">
        <div className="bg-background px-4">
          <div className="w-2 h-2 rounded-full bg-spotify-green animate-pulse" />
        </div>
      </div>
    </div>
  )
}

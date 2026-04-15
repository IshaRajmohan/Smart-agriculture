'use client'

interface TopbarProps {
  dark: boolean
  onThemeToggle: () => void
  currentCrop: string
  onCropChange: (crop: string) => void
  rainOn: boolean
  onRainToggle: (checked: boolean) => void
}

export function Topbar({
  dark,
  onThemeToggle,
  currentCrop,
  onCropChange,
  rainOn,
  onRainToggle,
}: TopbarProps) {
  return (
    <div className="flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#1a7a52] rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-bold text-foreground">FarmSense AI</h1>
          <p className="text-xs text-[#5a6357] dark:text-[#8a9e86]">Smart Irrigation Advisor</p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Crop Selector */}
        <select
          value={currentCrop}
          onChange={(e) => onCropChange(e.target.value)}
          className="px-4 py-2 text-sm font-medium text-foreground bg-transparent border-0 cursor-pointer focus:outline-none"
        >
          <option value="rice">Rice</option>
          <option value="wheat">Wheat</option>
          <option value="tomato">Tomato</option>
        </select>

        {/* Rain Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[#5a6357] dark:text-[#8a9e86]">Simulate Rain</span>
          <button
            onClick={() => onRainToggle(!rainOn)}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              rainOn ? 'bg-[#1a7a52]' : 'bg-[#dde0d8] dark:bg-[#2a342a]'
            }`}
          >
            <div
              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                rainOn ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={onThemeToggle}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-foreground rounded hover:bg-[#f0f2ef] dark:hover:bg-[#1e2620] transition-colors"
        >
          {dark ? '☀️' : '🌙'} {dark ? 'Light' : 'Dark'}
        </button>
      </div>
    </div>
  )
}

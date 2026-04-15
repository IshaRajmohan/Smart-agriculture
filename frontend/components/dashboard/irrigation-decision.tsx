interface IrrigationDecisionProps {
  metrics: {
    soilMoisture: number
    temperature: number
    healthScore: number
    humidity: number
    phLevel: number
  }
  currentCrop: string
  rainOn: boolean
}

const cropData = {
  rice: { threshold: 50, label: 'Rice' },
  wheat: { threshold: 35, label: 'Wheat' },
  tomato: { threshold: 40, label: 'Tomato' },
}

export function IrrigationDecision({
  metrics,
  currentCrop,
  rainOn,
}: IrrigationDecisionProps) {
  const crop = cropData[currentCrop as keyof typeof cropData]
  const threshold = crop.threshold
  const needsWater = metrics.soilMoisture < threshold
  const diff = threshold - metrics.soilMoisture
  const priority = diff > 15 ? 'High' : diff > 5 ? 'Medium' : 'Low'

  return (
    <div className="bg-white dark:bg-[#171d16] rounded-lg p-6">
      <h2 className="text-xs font-semibold text-[#5a6357] dark:text-[#8a9e86] uppercase tracking-wider mb-4">Irrigation Decision</h2>
      
      <h3 className="text-2xl font-bold text-foreground mb-3">
        {needsWater ? 'Water Needed' : 'Water Not Needed'}
      </h3>
      
      <p className="text-sm text-[#1a7a52] dark:text-[#3db87a] mb-6">
        {needsWater ? 'Moisture below crop threshold' : 'Optimal moisture level'}
      </p>

      {/* Priority Level */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold text-[#5a6357] dark:text-[#8a9e86] uppercase tracking-wider">Priority Level</p>
          <span className="text-xs font-semibold text-[#1a7a52] dark:text-[#3db87a]">{priority}</span>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 h-2 bg-[#1a7a52] dark:bg-[#3db87a] rounded-full"></div>
          <div className="flex-1 h-2 bg-[#dde0d8] dark:bg-[#2a342a] rounded-full"></div>
          <div className="flex-1 h-2 bg-[#dde0d8] dark:bg-[#2a342a] rounded-full"></div>
        </div>
      </div>

      {/* Soil Health */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs text-[#5a6357] dark:text-[#8a9e86]">Soil Health</p>
          <span className="text-sm font-semibold text-foreground">{metrics.healthScore}%</span>
        </div>
        <div className="w-full h-2 bg-[#dde0d8] dark:bg-[#2a342a] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1a7a52] dark:bg-[#3db87a] rounded-full transition-all"
            style={{ width: `${metrics.healthScore}%` }}
          ></div>
        </div>
      </div>

      <p className="text-xs text-[#5a6357] dark:text-[#8a9e86] mt-4">Crop: <strong>{crop.label}</strong></p>
    </div>
  )
}

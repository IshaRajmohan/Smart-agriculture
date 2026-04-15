interface MetricsGridProps {
  metrics: {
    soilMoisture: number
    temperature: number
    healthScore: number
    humidity: number
    phLevel: number
  }
  healthScore: number
}

interface MetricCardProps {
  label: string
  value: string | number
  unit: string
}

function MetricCard({ label, value, unit }: MetricCardProps) {
  return (
    <div className="bg-white dark:bg-[#171d16] rounded-lg p-5 flex-1">
      <p className="text-xs font-semibold text-[#5a6357] dark:text-[#8a9e86] uppercase tracking-wider mb-2">{label}</p>
      <p className="text-3xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-[#5a6357] dark:text-[#8a9e86] mt-1">{unit}</p>
    </div>
  )
}

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="flex gap-4 overflow-x-auto">
      <MetricCard
        label="Soil Moisture"
        value={metrics.soilMoisture}
        unit="% VWC"
      />
      <MetricCard
        label="Temperature"
        value={metrics.temperature}
        unit="°C"
      />
      <MetricCard
        label="Soil Health Score"
        value={metrics.healthScore}
        unit="/ 100"
      />
      <MetricCard
        label="Humidity"
        value={metrics.humidity}
        unit="% RH"
      />
      <MetricCard
        label="Last Updated"
        value="17:20:49"
        unit="live"
      />
    </div>
  )
}

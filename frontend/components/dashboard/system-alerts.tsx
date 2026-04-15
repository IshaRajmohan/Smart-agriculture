interface SystemAlertsProps {
  metrics: {
    soilMoisture: number
    temperature: number
    healthScore: number
    humidity: number
    phLevel: number
  }
}

interface AlertItemProps {
  type: 'normal' | 'warning' | 'critical'
  title: string
  subtitle: string
}

function AlertItem({ type, title, subtitle }: AlertItemProps) {
  const typeStyles = {
    normal: {
      container: 'bg-[#e3f5ec] dark:bg-[#0a2118]',
      dot: 'bg-[#1a7a52]',
      textColor: 'text-[#1a7a52] dark:text-[#3db87a]',
    },
    warning: {
      container: 'bg-[#fdf3dc] dark:bg-[#1f1500]',
      dot: 'bg-[#8a5e0a]',
      textColor: 'text-[#8a5e0a] dark:text-[#d4a444]',
    },
    critical: {
      container: 'bg-[#fdeaea] dark:bg-[#1f0808]',
      dot: 'bg-[#8b2a2a]',
      textColor: 'text-[#8b2a2a] dark:text-[#e05c5c]',
    },
  }

  const styles = typeStyles[type]

  return (
    <div className={`p-4 rounded-lg ${styles.container}`}>
      <div className="flex gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${styles.dot} flex-shrink-0 mt-1`}></div>
        <div className="flex-1">
          <p className={`text-sm font-medium ${styles.textColor}`}>{title}</p>
          <p className="text-xs text-[#5a6357] dark:text-[#8a9e86] mt-1">{subtitle}</p>
        </div>
      </div>
    </div>
  )
}

export function SystemAlerts({ metrics }: SystemAlertsProps) {
  const alerts: AlertItemProps[] = [
    {
      type: 'normal',
      title: 'Soil moisture within optimal range',
      subtitle: 'Normal — No action required',
    },
    {
      type: 'warning',
      title: 'Temperature rising above threshold',
      subtitle: 'Warning — Monitor closely',
    },
    {
      type: 'normal',
      title: 'Soil health score stable',
      subtitle: 'Normal — Good condition',
    },
  ]

  return (
    <div className="bg-white dark:bg-[#171d16] rounded-lg p-6">
      <h2 className="text-xs font-semibold text-[#5a6357] dark:text-[#8a9e86] uppercase tracking-wider mb-4">Alerts</h2>
      
      <div className="space-y-3">
        {alerts.map((alert, idx) => (
          <AlertItem key={idx} {...alert} />
        ))}
      </div>
    </div>
  )
}

'use client'

import { useState, useEffect, useRef } from 'react'
import { Chart as ChartJS, LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, Tooltip, Filler } from 'chart.js'
import { Topbar } from '@/components/dashboard/topbar'
import { MetricsGrid } from '@/components/dashboard/metrics-grid'
import { IrrigationDecision } from '@/components/dashboard/irrigation-decision'
import { SystemAlerts } from '@/components/dashboard/system-alerts'
import { MoistureChart } from '@/components/dashboard/moisture-chart'
import { FarmingAssistant } from '@/components/dashboard/farming-assistant'

ChartJS.register(LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, Tooltip, Filler)

export default function Dashboard() {
  const [dark, setDark] = useState(false)
  const [currentCrop, setCurrentCrop] = useState('rice')
  const [rainOn, setRainOn] = useState(false)
  const [metrics, setMetrics] = useState({
    soilMoisture: 42,
    temperature: 28,
    healthScore: 74,
    humidity: 65,
    phLevel: 6.8,
  })
  const [moistureHistory, setMoistureHistory] = useState([52, 55, 58, 54, 50, 47, 51, 56, 60, 57, 54, 52])

  const cropData = {
    rice: { moisture: 56, temp: 26, health: 80, humidity: 75, ph: 6.5, threshold: 50, label: 'Rice' },
    wheat: { moisture: 35, temp: 22, health: 68, humidity: 50, ph: 7.0, threshold: 35, label: 'Wheat' },
    tomato: { moisture: 42, temp: 28, health: 74, humidity: 65, ph: 6.8, threshold: 40, label: 'Tomato' },
  }

  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark'
    setDark(isDark)
    if (isDark) document.documentElement.classList.add('dark')
  }, [])

  const toggleTheme = () => {
    const newDark = !dark
    setDark(newDark)
    if (newDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  const handleCropChange = (crop: string) => {
    setCurrentCrop(crop)
    const d = cropData[crop as keyof typeof cropData]
    const newHistory = moistureHistory.map(() => Math.round(d.moisture + (Math.random() * 12 - 6)))
    setMoistureHistory(newHistory)
    updateMetrics(rainOn ? Math.min(d.moisture + 18, 100) : d.moisture, d.temp, d.health, d.humidity, d.ph)
  }

  const handleRainToggle = (checked: boolean) => {
    setRainOn(checked)
    const d = cropData[currentCrop as keyof typeof cropData]
    const m = checked ? Math.min(d.moisture + 18, 100) : d.moisture
    updateMetrics(m, d.temp, d.health, d.humidity, d.ph)
  }

  const updateMetrics = (m: number, t: number, h: number, hum: number, ph: number) => {
    setMetrics({
      soilMoisture: m,
      temperature: t,
      healthScore: h,
      humidity: hum,
      phLevel: ph,
    })
  }

  return (
    <div className="min-h-screen bg-[#f4f6f3] dark:bg-[#0f1410] text-foreground">
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        <Topbar 
          dark={dark} 
          onThemeToggle={toggleTheme}
          currentCrop={currentCrop}
          onCropChange={handleCropChange}
          rainOn={rainOn}
          onRainToggle={handleRainToggle}
        />

        <MetricsGrid metrics={metrics} healthScore={metrics.healthScore} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <IrrigationDecision 
              metrics={metrics}
              currentCrop={currentCrop}
              rainOn={rainOn}
            />
          </div>
          <div className="lg:col-span-2">
            <SystemAlerts metrics={metrics} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <MoistureChart 
              data={moistureHistory}
              dark={dark}
              currentCrop={currentCrop}
            />
          </div>
          <div className="lg:col-span-1">
            <FarmingAssistant />
          </div>
        </div>
      </div>
    </div>
  )
}

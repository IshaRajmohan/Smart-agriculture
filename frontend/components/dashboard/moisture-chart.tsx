'use client'

import { useEffect, useRef } from 'react'
import { Chart as ChartJS, LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, Tooltip, Filler } from 'chart.js'

ChartJS.register(LineController, LineElement, PointElement, LinearScale, Title, CategoryScale, Tooltip, Filler)

interface MoistureChartProps {
  data: number[]
  dark: boolean
  currentCrop: string
}

export function MoistureChart({ data, dark, currentCrop }: MoistureChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chartRef = useRef<any>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) return

    const isDark = document.documentElement.classList.contains('dark')
    const colors = {
      line: isDark ? '#3db87a' : '#1a7a52',
      fill: isDark ? 'rgba(61, 184, 122, 0.1)' : 'rgba(26, 122, 82, 0.1)',
      text: isDark ? '#e4ede0' : '#1a1f18',
      grid: isDark ? '#2a342a' : '#dde0d8',
    }

    if (chartRef.current) {
      chartRef.current.destroy()
    }

    chartRef.current = new ChartJS(ctx, {
      type: 'line',
      data: {
        labels: Array.from({ length: 12 }, (_, i) => {
          const hour = Math.max(0, new Date().getHours() - (11 - i))
          return hour + ':00'
        }),
        datasets: [
          {
            label: 'Soil Moisture (%)',
            data: data,
            borderColor: colors.line,
            backgroundColor: colors.fill,
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: colors.line,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointHoverRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: false,
          },
          title: {
            display: false,
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            padding: 10,
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: colors.line,
            borderWidth: 1,
            titleFont: {
              size: 12,
              weight: 'bold',
            },
            bodyFont: {
              size: 11,
            },
            displayColors: false,
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              color: colors.text,
              font: {
                size: 11,
              },
            },
          },
          y: {
            min: 0,
            max: 100,
            grid: {
              color: colors.grid,
              drawBorder: false,
            },
            ticks: {
              color: colors.text,
              font: {
                size: 11,
              },
              stepSize: 25,
            },
          },
        },
      },
    })

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
      }
    }
  }, [data, dark])

  return (
    <div className="bg-white dark:bg-[#171d16] rounded-lg p-6">
      <h2 className="text-xs font-semibold text-[#5a6357] dark:text-[#8a9e86] uppercase tracking-wider mb-4">
        Soil Moisture Over Time (Last 12 hrs)
      </h2>
      <div className="relative h-64">
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  )
}

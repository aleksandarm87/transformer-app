import { ref, shallowRef, computed, onMounted, onBeforeUnmount, watch, type Ref } from "vue"
import { Chart, registerables } from "chart.js"
import type { ChartData, ChartOptions } from "chart.js"
import 'chartjs-adapter-date-fns'
import type { Transformer } from "@/types/transformer"

// Register Chart.js
Chart.register(...registerables)

// Types
interface LineChartOptions {
  transformers: Ref<Transformer[]>
  visibleDatasets: Ref<number[]>
  filteredIds: Ref<number[]>
}

// Chart configuration
const options: ChartOptions<'line'> = {
  responsive: true,
  animation: false,
  scales: {
    x: {
      type: 'time',
      time: {
        unit: 'day',
        displayFormats: {
          day: 'dd.MM'
        }
      }
    },
    y: {
      ticks: {
        callback: v => `${Number(v).toLocaleString()} V`
      }
    }
  },
  plugins: {
    legend: {
      display: false
    }
  }
}

export function useLineChart({ transformers, visibleDatasets, filteredIds }: LineChartOptions) {
  const canvasRef = ref<HTMLCanvasElement | null>(null)
  const chart = shallowRef<Chart<'line'> | null>(null)

  const chartData = computed((): ChartData<'line'> => ({
    datasets: transformers.value.map((t, i) => {
      const visible = visibleDatasets.value.includes(i) && filteredIds.value.includes(i)
      return {
        label: t.name,
        data: t.lastTenVoltageReadings.map(v => ({ 
          x: new Date(v.timestamp).getTime(), 
          y: v.voltage 
        })),
        borderWidth: visible ? 2 : 0,
        pointRadius: visible ? 4 : 0,
        pointHoverRadius: visible ? 9 : 0,
        pointBackgroundColor: ctx => visible ? ctx.dataset.borderColor as string : 'transparent',
        pointBorderWidth: 0,
        tension: 0.2,
        pointStyle: 'rectRounded'
      }
    })
  }))

  const init = () => {
    if (!canvasRef.value) return
    
    chart.value?.destroy()
    chart.value = new Chart(canvasRef.value, {
      type: 'line',
      data: chartData.value,
      options
    })
  }

  const update = () => {
    if (chart.value) {
      chart.value.data = chartData.value
      chart.value.update('none')
    }
  }

  onMounted(init)
  onBeforeUnmount(() => chart.value?.destroy())
  watch([transformers, visibleDatasets, filteredIds], update, { deep: true })

  return { canvasRef, chart, update }
}
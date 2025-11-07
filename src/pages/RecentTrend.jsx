import React, { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { trending } from '../data'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const labels = ['6 AM', '8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM', '10 PM']

const demandData = [20, 30, 45, 60, 48, 72, 88, 95, 90]
const supplyData = [15, 28, 40, 55, 46, 70, 82, 90, 92]

export default function RecentTrend() {
  const [data, setData] = useState();
  // you can use data prop to show actual data from api if needed
  // or use fetching inside useEffect
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('API_ENDPOINT_FOR_RECENT_TRENDS');
        const jsonData = await res.json();
        setData(jsonData);
      } catch (error) {
        console.error('Error fetching recent trends data:', error);
      }
    }

    fetchData();
  
    return () => {
      // cleanup if needed
    }
  }, [])
  
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold">Trending Vibes Analytics</h3>
          <div className="mt-6 space-y-4">
            {trending.map((t) => (
              <div key={t.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div>{t.label}</div>
                </div>
                <div className="w-1/2 bg-white/10 rounded-full h-3">
                  <div className="bg-yellow-400 h-3 rounded-full" style={{ width: `${t.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold">Hourly Demand & Supply Trend</h3>
          <div className="mt-6">
            <EmbeddedChart />
          </div>
        </div>
      </div>
    </div>
  )
}

/* reusable embedded chart component */
export function EmbeddedChart({chartData}) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Demand',
        data: demandData,
        tension: 0.35,
        borderWidth: 2.5,
        borderColor: '#F7C948',
        pointRadius: 2,
        pointBackgroundColor: '#F7C948',
        fill: false,
      },
      {
        label: 'Supply',
        data: supplyData,
        tension: 0.35,
        borderWidth: 2.5,
        borderColor: '#E6C44A',
        pointRadius: 2,
        pointBackgroundColor: '#E6C44A',
        fill: false,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }, // hide legend for cleaner look
      tooltip: { mode: 'index', intersect: false },
      title: { display: false },
    },
    scales: {
      x: {
        ticks: { display: false }, // hide numbers
        grid: { display: false, drawBorder: false },
        title: {
          display: true,
          text: 'Users & Creator',
          color: '#D1D5DB',
          font: { size: 12, weight: '600' },
        },
      },
      y: {
        ticks: { display: false }, // hide numbers
        grid: {
          color: 'rgba(255,255,255,0.03)',
        },
        title: {
          display: true,
          text: 'Time',
          color: '#D1D5DB',
          font: { size: 12, weight: '600' },
        },
      },
    },
    elements: {
      line: {
        borderCapStyle: 'round',
        borderJoinStyle: 'round',
      },
    },
  }

  return (
    <div style={{ height: 260 }}>
      <Line data={data} options={options} />
    </div>
  )
}

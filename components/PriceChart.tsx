'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatPrice } from '@/lib/utils'
import { format } from 'date-fns'

interface PriceHistory {
  price: number
  checkedAt: string
}

interface PriceChartProps {
  priceHistory: PriceHistory[]
}

export default function PriceChart({ priceHistory }: PriceChartProps) {
  const chartData = priceHistory.map((entry) => ({
    price: entry.price,
    date: format(new Date(entry.checkedAt), 'MMM dd'),
    fullDate: format(new Date(entry.checkedAt), 'MMM dd, yyyy HH:mm'),
  }))

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
          <p className="font-medium">{payload[0].payload.fullDate}</p>
          <p className="text-blue-600 font-bold">
            {formatPrice(payload[0].value)}
          </p>
        </div>
      )
    }
    return null
  }

  if (chartData.length === 0) {
    return <p className="text-gray-600">No price history available yet.</p>
  }

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#2563eb"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}



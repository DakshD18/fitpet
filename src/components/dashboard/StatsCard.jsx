import { Footprints, Flame, Moon, Droplets, TrendingUp } from "lucide-react"

const iconMap = {
  footprints: Footprints,
  flame: Flame,
  moon: Moon,
  droplet: Droplets,
}

export default function StatsCard({ title, value, icon, trend }) {
  const Icon = iconMap[icon] || TrendingUp
  const isPositive = trend && trend.startsWith("+")
  const isNeutral = trend && !trend.startsWith("+") && !trend.startsWith("-")

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-start mb-3">
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center">
          <Icon size={18} className="text-teal-600" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-900">{value}</h3>
      {trend && (
        <p className={`text-xs mt-1 font-medium ${isNeutral ? "text-gray-400" : isPositive ? "text-green-500" : "text-red-400"}`}>
          {trend} vs yesterday
        </p>
      )}
    </div>
  )
}
import { useNavigate, useLocation } from "react-router-dom"
import { PawPrint, Activity, Utensils, HeartPulse, Settings } from "lucide-react"

const navItems = [
  { label: "Dashboard", path: "/", icon: Activity },
  { label: "Activity Logs", path: "/activity", icon: Activity },
  { label: "Nutrition", path: "/nutrition", icon: Utensils },
  { label: "Health Records", path: "/health", icon: HeartPulse },
  { label: "Settings", path: "/settings", icon: Settings },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <aside className="w-64 bg-white shadow-sm hidden lg:flex flex-col justify-between flex-shrink-0">
      <div>
        <div className="p-6 text-teal-600 font-bold text-xl flex items-center gap-2 border-b">
          <PawPrint /> FitPet
        </div>
        <nav className="px-3 py-4 space-y-1">
          {navItems.map(({ label, path, icon: Icon }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === path
                  ? "bg-teal-50 text-teal-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t">
        <p className="font-semibold text-sm">Sarah Jenkins</p>
        <p className="text-xs text-gray-500">Premium Member</p>
      </div>
    </aside>
  )
}